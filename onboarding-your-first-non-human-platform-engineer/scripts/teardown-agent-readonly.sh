#!/usr/bin/env bash
# Removes what setup-agent-readonly.sh created: the ESC environment and the IAM
# role. The OIDC provider for api.pulumi.com/oidc stays: other environments in
# the account (pulumi-idp/auth among them) use it. Safe to run again.
#   pulumi env run pulumi-idp/auth -- ./scripts/teardown-agent-readonly.sh
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
preflight

env_name="$(esc_env)"

say "ESC environment $env_name"
if esc_env_exists "$env_name"; then
  pulumi env rm --yes "$env_name"
else
  echo "not found, skipping"
fi

say "IAM role $ROLE_NAME"
if aws iam get-role --role-name "$ROLE_NAME" >/dev/null 2>&1; then
  aws iam delete-role-policy --role-name "$ROLE_NAME" --policy-name "$DENY_POLICY_NAME" 2>/dev/null || true
  aws iam detach-role-policy --role-name "$ROLE_NAME" --policy-arn "$READONLY_POLICY_ARN" 2>/dev/null || true
  aws iam delete-role --role-name "$ROLE_NAME"
  echo "deleted"
else
  echo "not found, skipping"
fi

say "Done"
