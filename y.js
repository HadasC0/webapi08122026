require('dotenv').config({ quiet: true });
const jwt = require('jsonwebtoken');

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJVaWQiOjIzLCJFbWFpbCI6ImNvaGVuMzMxOUBnbWFpbC5jb20iLCJpYXQiOjE3OTg1Njc3MDAsImV4cCI6MTc5ODU3MTMwMH0.Tlr937U0BbhZWe0gUWd-wTiRx3suHcNSKBoTbEtAXvs";

try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    console.log(payload);
} catch (err) {
    console.log("invalid token:", err.message);
}