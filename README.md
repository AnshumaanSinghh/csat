# CSAT Feedback

A customer satisfaction (CSAT) feedback app for iOS, Android and the web, built with React Native, Expo SDK 58 and TypeScript.

A customer rates their experience from 1 to 5 stars. A low rating (3 or below) asks what went wrong, and the thank-you screen changes with the rating: a celebration for a good rating, an apology and a "Contact support" button for a bad one. Optional comments (up to 500 characters) and up to three tags round out the response, and every field is validated with Zod before it is sent.

## Run it

```sh
cd CSAT-FEEDBACK-main
npm install
npm start
```

Then press `i` for iOS, `a` for Android or `w` for the web. Until a server is configured the app uses a mock API, so you can try the whole flow straight away. To send responses to your own server, set `EXPO_PUBLIC_API_URL`, or change the URL in [`src/api/config.ts`](CSAT-FEEDBACK-main/src/api/config.ts). `npm test` runs the validation and API tests.

The full feature list, project structure and API payload are in [the app's README](CSAT-FEEDBACK-main/README.md).

## Stack

React Native 0.88 · Expo SDK 58 · TypeScript · React Navigation · react-hook-form · Zod · Axios

## License

[MIT](LICENSE)
