require("dotenv").config();

const PORT = process.env.PORT || 3000;
const MESSAGE = process.env.MESSAGE || "Hello World";

console.log(MESSAGE);

require("http").createServer((req, res) => {
  res.end(MESSAGE);
}).listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
