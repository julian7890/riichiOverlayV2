import { NextResponse } from "next/server";

export async function POST() {
  const response = await fetch(
    "https://us-east-1.aws.data.mongodb-api.com/app/data-hbdoo/endpoint/data/v1/action/find",
    {
      method: "post",
      headers: {
        "api-key":
          "G16rFPz3vewQ5g4ZNpmGZz5AdbxmcoqWJLVCgsAJmKKRv0MLBC7K9AFUi15tsHZ8",
        "Content-Type": "application/ejson",
        Accept: "application/json",
      },
      body: JSON.stringify({
        dataSource: "Cluster0",
        database: "nLeague",
        collection: "teams",
        filter: {},
      }),
    }
  );

  const data = await response.json();

  const add = await fetch(
    "https://us-east-1.aws.data.mongodb-api.com/app/data-hbdoo/endpoint/data/v1/action/insertMany",
    {
      method: "post",
      headers: {
        "api-key":
          "G16rFPz3vewQ5g4ZNpmGZz5AdbxmcoqWJLVCgsAJmKKRv0MLBC7K9AFUi15tsHZ8",
        "Content-Type": "application/ejson",
        Accept: "application/json",
      },
      body: JSON.stringify({
        dataSource: "Cluster0",
        database: "nLeagueV2",
        collection: "teams",
        documents: data.documents,
      }),
    }
  );

  const copy = await add.json();

  console.log(copy);

  return NextResponse.json(copy);
}
