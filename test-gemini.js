const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI("AIzaSyCaLmp_B6zR8krzms8tv8RT6zkZJkMTfJA");
// Let's use the REST API manually to list models, since the SDK doesn't expose it easily or wait maybe it does.
async function list() {
  const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyCaLmp_B6zR8krzms8tv8RT6zkZJkMTfJA");
  const json = await res.json();
  console.log(json);
}
list();
