import app from "./app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("================================");
    console.log("HOF Performance Intelligence API");
    console.log(`Running on port ${PORT}`);
    console.log("================================");
});
