/** Row 11a + 11b integration invoke channels routed through the desktop backend. */
export const BACKEND_INTEGRATION_IPC_INVOKE_CHANNELS = [
  'hostedReview:forBranch',
  'hostedReview:getCreationEligibility',
  'hostedReview:create',
  'hostedReview:createStacked',
  'linkPreview:get',
  'bitbucket:connect',
  'bitbucket:disconnect',
  'bitbucket:status'
] as const
