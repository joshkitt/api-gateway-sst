/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "ru-test",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: ["production"].includes(input?.stage),
      home: "aws",
    };
  },
  async run() {
    new sst.aws.StaticSite("StaticSite", {
      path: "static",
    });

    const api = new sst.aws.ApiGatewayV2("Api");
    api.route("GET /api/{proxy+}", {
      handler: "src/index.handler",
      runtime: "nodejs22.x",
    });
  },
});
