const fs = require("fs");
const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();

app.use(express.static("public"));

// SQLite 데이터베이스 생성
const db = new sqlite3.Database("gimbap.db");

db.run(`
CREATE TABLE IF NOT EXISTS score (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    money INTEGER
)
`);

let 돈 = 0;
let 밥 = 10;
let 김 = 10;
let 단무지 = 10;

// 저장파일 불러오기
if (fs.existsSync("save.json")) {
    const 데이터 = JSON.parse(
        fs.readFileSync("save.json", "utf8")
    );

    돈 = 데이터.돈;
    밥 = 데이터.밥;
    김 = 데이터.김;
    단무지 = 데이터.단무지;
}

// 저장 함수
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

// 현재 상태 보기
app.get("/score", (req, res) => {
    res.json({
        돈,
        밥,
        김,
        단무지
    });
});

// 김밥 만들기
app.get("/add", (req, res) => {

    if (밥 <= 0 || 김 <= 0 || 단무지 <= 0) {
        return res.json({
            돈,
            밥,
            김,
            단무지,
            메시지: "재료가 부족합니다!"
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

// 재료 구매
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

app.listen(3000, () => {
    console.log("서버 실행!");
});