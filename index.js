const express = require('express');
const app = express();

app.use(express.json());

app.post('/', (req, res) => {
    const msg = req.body.userRequest.utterance;

    let reply = msg.replace(/완희/g, "수현");

    res.json({
        version: "2.0",
        template: {
            outputs: [
                {
                    simpleText: {
                        text: reply
                    }
                }
            ]
        }
    });
});

app.listen(3000);
