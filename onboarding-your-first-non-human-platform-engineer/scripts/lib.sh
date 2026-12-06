#!/usr/bin/env bash
# lib.sh: shared bits for the agent-identity scripts (sourced, not run).
# shellcheck disable=SC2034 # the variables are used by the scripts that source this file
WORKSHOP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ESC_TEMPLATE="$WORKSHOP_DIR/esc/agent-readonly.yaml"

# Where the read-only ESC environment lives: <org>/<ESC_PROJECT>/<ESC_NAME>.
ESC_PROJECT="${AGENT_ESC_PROJECT:-onboarding-agent}"
ESC_NAME="${AGENT_ESC_NAME:-agent-readonly}"
ROLE_NAME="${AGENT_ROLE_NAME:-acme-agent-readonly}"
REGION="${AWS_REGION:-us-east-2}"   # matches aws:region in Pulumi.dev.yaml
READONLY_POLICY_ARN="arn:aws:iam::aws:policy/ReadOnlyAccess"
# ReadOnlyAccess also allows data-plane reads (object contents, table items,
# parameters, secrets, log events). Preview needs none of them, so an inline
# policy on the role denies them: the agent can look at infrastructure, not data.
DENY_POLICY_NAME="deny-data-plane-reads"
DENY_POLICY_DOCUMENT='{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "DenyDataPlaneReads",
    "Effect": "Deny",
    "Action": [
      "s3:GetObject*",
      "dynamodb:GetItem", "dynamodb:BatchGetItem", "dynamodb:Query", "dynamodb:Scan",
      "dynamodb:GetRecords", "dynamodb:PartiQLSelect",
      "ssm:GetParameter", "ssm:GetParameters", "ssm:GetParametersByPath",
      "secretsmanager:GetSecretValue",
      "logs:GetLogEvents", "logs:FilterLogEvents", "logs:StartQuery", "logs:GetQueryResults",
      "kinesis:GetRecords",
      "sqs:ReceiveMessage"
    ],
    "Resource": "*"
  }]
}'
OIDC_HOST="api.pulumi.com/oidc"     # the issuer ESC signs its OIDC tokens with

say() { printf '\n==> %s\n' "$*"; }
die() { printf 'error: %s\n' "$*" >&2; exit 1; }
need() { command -v "$1" >/dev/null 2>&1 || die "$1 is required but not on PATH"; }

# The Pulumi organization: PULUMI_ORG, else the CLI default.
org() {
  if [ -n "${PULUMI_ORG:-}" ]; then printf '%s' "$PULUMI_ORG"; return; fi
  pulumi org get-default 2>/dev/null | head -n1 | tr -d '[:space:]'
}
esc_env() { printf '%s/%s/%s' "$(org)" "$ESC_PROJECT" "$ESC_NAME"; }

# The sub claim ESC puts in the token it presents to AWS for this environment.
oidc_subject() { printf 'pulumi:environments:org:%s:env:%s/%s' "$(org)" "$ESC_PROJECT" "$ESC_NAME"; }

account_id() { aws sts get-caller-identity --query Account --output text; }
oidc_provider_arn() { printf 'arn:aws:iam::%s:oidc-provider/%s' "$(account_id)" "$OIDC_HOST"; }

esc_env_exists() { pulumi env get "$1" >/dev/null 2>&1; }

# Fail early with a clear message instead of halfway through.
preflight() {
  need aws; need pulumi
  [ -n "$(org)" ] || die "no Pulumi organization: export PULUMI_ORG=<org> or run pulumi org set-default <org>"
  aws sts get-caller-identity >/dev/null 2>&1 \
    || die "no AWS credentials: run this script as  pulumi env run pulumi-idp/auth -- $0"
}
