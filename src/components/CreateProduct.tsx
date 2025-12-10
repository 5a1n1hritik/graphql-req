"use client";

import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useState } from "react";

const CREATE_PRODUCT = gql`
  mutation ($input: ProductInput!) {
    createProduct(input: $input) {
      id
      title
      description
    }
  }
`;

export default function CreateProduct() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [createProduct, { loading }] = useMutation(CREATE_PRODUCT, {
    refetchQueries: ["GetProducts"],
  });

  const submit = async () => {
    await createProduct({
      variables: { input: { title, description } }
    });

    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      <button disabled={loading}>Create</button>
    </form>
  );
}
