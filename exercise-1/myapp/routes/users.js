var express = require('express');
var router = express.Router();
var bodyParser = require('body-parser');

// set up body-parser middleware
var urlencodedParser = bodyParser.urlencoded({ extended: false });
var jsonParser = bodyParser.json();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

/* POST route using body-parser */
router.post('/', urlencodedParser, jsonParser, function(req, res, next) {
  console.log('POST body:', req.body);
  res.send('POST received!');
});

module.exports = router;
