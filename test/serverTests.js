var app = require("../server"),
    assert = require("assert"),
    http = require("http");

describe("Server", function () {
    var server;
    var port;

    before(function (done) {
        server = app.listen(0, function () {
            port = server.address().port;
            done();
        });
    });

    after(function (done) {
        server.close(done);
    });

    it("GET /start should respond with status 200 and the initial game state", function (done) {
        http.get("http://localhost:" + port + "/start", function (response) {
            assert.equal(response.statusCode, 200);
            var body = "";
            response.on("data", function (chunk) {
                body += chunk;
            });
            response.on("end", function () {
                var gameState = JSON.parse(body);
                assert.equal(gameState.currentPlayer, "white");
                assert.equal(gameState.pieces.length, 32);
                done();
            });
        }).on("error", done);
    });
});
