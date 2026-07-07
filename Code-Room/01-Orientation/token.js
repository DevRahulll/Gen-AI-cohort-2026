import { get_encoding } from "tiktoken";

const encoderForGpt2 = get_encoding("gpt2");

const encoded = encoderForGpt2.encode("I love Pink");

console.log(encoded);

const decodedToken = encoderForGpt2.decode(encoded);

console.log(new TextDecoder().decode(decodedToken));
