import { fromLoginCredentials } from "@aws-sdk/credential-providers";

const region = "ap-south-1";

export function getAwsConfig() {
  return {
    region,
    ...(process.env.AWS_LOGIN_PROFILE
      ? {
          credentials: fromLoginCredentials({
            profile: process.env.AWS_LOGIN_PROFILE,
            clientConfig: { region },
          }),
        }
      : {}),
  };
}
