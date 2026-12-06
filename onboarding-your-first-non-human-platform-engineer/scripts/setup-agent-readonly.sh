#!/usr/bin/env bash
# Creates the read-only identity for the AI agent: an IAM role with ReadOnlyAccess
# and an inline deny for data-plane reads (see lib.sh),
# that only the ESC environment <org>/onboarding-agent/agent-readonly can assume
# (OIDC), and that ESC environment. Safe to run again: it updates what exists.
# Run it once, by a human, with admin credentials from ESC:
#   pulumi env run pulumi-idp/auth -- ./scripts/setup-agent-readonly.sh
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
preflight

pulumi_org="$(org)"
env_name="$(esc_env)"
provider_arn="$(oidc_provider_arn)"

say "OIDC provider https://$OIDC_HOST (audience aws:$pulumi_org)"
if aws iam get-open-id-connect-provider --open-id-connect-provider-arn "$provider_arn" >/dev/null 2>&1; then
  # Adding a client id that is already there is a no-op.
  aws iam add-client-id-to-open-id-connect-provider \
    --open-id-connect-provider-arn "$provider_arn" --client-id "aws:$pulumi_org"
  echo "exists: $provider_arn"
else
  aws iam create-open-id-connect-provider --url "https://$OIDC_HOST" \
    --client-id-list "aws:$pulumi_org" >/dev/null
  echo "created: $provider_arn"
fi

# Only this one ESC environment, in this organization, can assume the role.
trust_policy="$(cat <<JSON
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Federated": "$provider_arn" },
    "Action": "sts:AssumeRoleWithWebIdentity",
    "Condition": {
      "StringEquals": {
        "$OIDC_HOST:aud": "aws:$pulumi_org",
        "$OIDC_HOST:sub": "$(oidc_subject)"
      }
    }
  }]
}
JSON
)"

say "IAM role $ROLE_NAME (ReadOnlyAccess minus data-plane reads, trusted by $env_name)"
if aws iam get-role --role-name "$ROLE_NAME" >/dev/null 2>&1; then
  aws iam update-assume-role-policy --role-name "$ROLE_NAME" --policy-document "$trust_policy"
  echo "updated trust policy"
else
  aws iam create-role --role-name "$ROLE_NAME" \
    --description "Read-only AWS access for the workshop AI agent, assumed through Pulumi ESC" \
    --assume-role-policy-document "$trust_policy" \
    --tags Key=Owner,Value=platform-team \
           Key=Workshop,Value=onboarding-your-first-non-human-platform-engineer \
           Key=ManagedBy,Value=setup-agent-readonly.sh >/dev/null
  echo "created"
fi
aws iam attach-role-policy --role-name "$ROLE_NAME" --policy-arn "$READONLY_POLICY_ARN"
aws iam put-role-policy --role-name "$ROLE_NAME" --policy-name "$DENY_POLICY_NAME" \
  --policy-document "$DENY_POLICY_DOCUMENT"
role_arn="$(aws iam get-role --role-name "$ROLE_NAME" --query Role.Arn --output text)"

say "ESC environment $env_name"
tmp="$(mktemp)"; trap 'rm -f "$tmp"' EXIT
sed -e "s|__ROLE_ARN__|$role_arn|" -e "s|__REGION__|$REGION|" "$ESC_TEMPLATE" >"$tmp"
if esc_env_exists "$env_name"; then
  pulumi env edit --file "$tmp" "$env_name"
  echo "updated"
else
  pulumi env init --file "$tmp" "$env_name"
fi

say "Done"
printf 'Role ARN:        %s\n' "$role_arn"
printf 'ESC environment: %s\n' "$env_name"
printf '\nPreview as the agent (from the workshop folder):\n'
printf '  pulumi env run %s -- pulumi preview --stack dev --config-file Pulumi.dev.agent.yaml\n' "$env_name"
