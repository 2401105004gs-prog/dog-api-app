const express = require("express");
const axios = require("axios");

const app = express();

app.set("view engine", "ejs");

app.get("/", async (req, res) => {
	try {
		const response = await axios.get(
			"https://dog.ceo/api/breeds/image/random"
		);

		res.render("index", {
			image: response.data.message
		});

	} catch (error) {
		res.send("エラーが発生しました");
	}
});

app.listen(3000, () => {
	console.log("Server Started");
});