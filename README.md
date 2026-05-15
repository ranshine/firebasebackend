# Node.js Student Backend

## Install

npm install

## Run

npm run dev

## Firebase Setup

1. Create Firebase project
2. Enable Firestore Database
3. Generate Service Account JSON
4. Rename file to:

firebase-service-account.json

5. Put it in project root

## Generic Response Format

{
  "success": true,
  "statusCode": 200,
  "message": "Students fetched successfully",
  "data": [],
  "errors": null
}
