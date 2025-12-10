import { GraphQLClient } from "graphql-request";

export const client = new GraphQLClient("http://192.168.1.84:3001/api/graphql", {
  headers: {
    "Content-Type": "application/json"
  }
});


// const API_URL = process.env.NEXT_PUBLIC_API_URL!;

// export const client = new GraphQLClient(`${API_URL}/api/graphql`);
