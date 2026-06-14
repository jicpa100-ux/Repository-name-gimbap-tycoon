const fs = require("fs");
const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();

app.use(express.static("public"));

const db = new sqlite3.Database("gimbap.db");

db.run(`
CREATE TABLE IF NOT EXISTS ranking (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    score INTEGER
)
`);

let 돈 = 0;
let 밥 = 10;
let 김 = 10;
let 단무지 = 10;

if (fs.existsSync("save.json")) {
    const 데이터 = JSON.parse(
        fs.readFileSync("save.json", "utf8")
    );

    돈 = 데이터.돈;
    밥 = 데이터.밥;
    김 = 데이터.김;
    단무지 = 데이터.단무지;
}

function 저장() {

    fs.writeFileSync(
        "save.json",
        JSON.stringify({
            돈,
            밥,
            김,
            단무지
        })
    );
}

app.get("/score", (req, res) => {

    res.json({
        돈,
        밥,
        김,
        단무지
    });
});

app.get("/add", (req, res) => {

    if (밥 <= 0 || 김 <= 0 || 단무지 <= 0) {

        return res.json({
            돈,
            밥,
            김,
            단무지,
            메시지: "재료 부족!"
        });
    }

    밥--;
    김--;
    단무지--;
    돈 += 10;

    저장();

    res.json({
        돈,
        밥,
        김,
        단무지
    });
});

app.get("/buy", (req, res) => {

    밥 += 10;
    김 += 10;
    단무지 += 10;

    저장();

    res.json({
        돈,
        밥,
        김,
        단무지
    });
});

app.get("/saveScore", (req, res) => {

    const 이름 =
        req.query.name || "익명";

    db.run(
        "INSERT INTO ranking(name, score) VALUES(?, ?)",
        [이름, 돈],
        (err) => {

            if (err) {
                return res.send("저장 실패");
            }

            res.send("점수 저장 완료!");
        }
    );
});

app.get("/ranking", (req, res) => {

    db.all(
        "SELECT * FROM ranking ORDER BY score DESC LIMIT 10",
        [],
        (err, rows) => {

            if (err) {
                return res.send("오류");
            }

            res.json(rows);
        }
    );
});

app.get("/clearRanking", (req, res) => {

    db.run(
        "DELETE FROM ranking",
        [],
        (err) => {

            if (err) {
                return res.send("삭제 실패");
            }

            res.send("랭킹 삭제 완료!");
        }
    );
});

app.listen(3000, () => {

    console.log("서버 실행!");
});