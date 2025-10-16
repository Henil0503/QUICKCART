const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox",
  client_id: "ATaJ0yHleaNoGM3u7N0PrmOVYeTCZk82UfIwWKZCzyk0FPg5m_M0w5hWPBa0jv6fNg1sJgblWpvsSyR4",
  client_secret: "EOpwocn7AXeb2qA9psUMvU_LQLHIGBjNx2VHm29JKOKj_uaCR7I--MsAcAPTokjqsR6spZ-Wi8rKbMia",
});

module.exports = paypal;
