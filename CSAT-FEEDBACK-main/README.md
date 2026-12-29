# CSAT Feedback System - React Native

A Customer Satisfaction (CSAT) Feedback & Thank You System built with React Native, TypeScript, and Expo.

## Features

✅ **Two-Screen Navigation Flow**
- Feedback Screen with comprehensive form
- Thank You Screen with conditional rendering based on rating

✅ **Complete Form Implementation**
- Star rating (1-5) with dynamic colors
- Conditional feedback options for low ratings (≤3)
- Additional comments with character counter (500 max)
- Multi-select tag chips (max 3)
- Real-time form validation

✅ **Advanced UI/UX**
- Smooth animations with the React Native Animated API
- Button press animations
- Screen transitions
- Icon scale-in effects
- Accessible and responsive design

✅ **Type-Safe Architecture**
- Full TypeScript implementation
- Zod schema validation
- Type-safe navigation

✅ **API Integration**
- Axios-based API client
- Mock API until a server is configured
- Proper error handling
- Request/response interceptors

## Tech Stack

- **Framework**: React Native 0.81 with Expo SDK 54
- **Language**: TypeScript
- **Navigation**: React Navigation (native-stack)
- **Form Handling**: react-hook-form
- **Validation**: Zod
- **API**: Axios
- **Icons**: @expo/vector-icons
- **Animations**: React Native Animated API

## Project Structure

```
CSAT FEEDBACK/
├── App.tsx                              # Main app entry with navigation
├── package.json                         # Dependencies and scripts
├── tsconfig.json                        # TypeScript configuration
├── app.json                             # Expo configuration
├── babel.config.js                      # Babel configuration
│
└── src/
    ├── types/
    │   └── index.ts                     # TypeScript types and interfaces
    │
    ├── utils/
    │   └── constants.ts                 # Colors, spacing, validation constants
    │
    ├── validation/
    │   └── feedbackSchema.ts            # Zod validation schema
    │
    ├── api/
    │   ├── config.ts                    # API configuration
    │   └── feedbackApi.ts               # API service layer
    │
    ├── components/
    │   ├── Button.tsx                   # Reusable button with animations
    │   ├── StarRating.tsx               # Star rating component
    │   ├── FeedbackOptions.tsx          # Radio button feedback options
    │   └── TagSelector.tsx              # Multi-select tag chips
    │
    └── screens/
        ├── FeedbackScreen.tsx           # Main feedback form screen
        └── ThankYouScreen.tsx           # Thank you confirmation screen
```

## Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Run on a platform**:
   ```bash
   npm run ios      # iOS
   npm run android  # Android
   npm run web      # Web (for testing)
   ```

## Configuration

### API Configuration

Set `EXPO_PUBLIC_API_URL` (for example in `.env.local`), or change the placeholder in `src/api/config.ts`, along with the campaign ID and support address:

```typescript
const API_CONFIG = {
  baseURL: process.env.EXPO_PUBLIC_API_URL || PLACEHOLDER_URL,
  timeout: 10000,
  campaignId: 123, // Your campaign ID
  supportEmail: 'support@example.com', // Your support address
};
```

### Validation Rules

Modify validation constants in `src/utils/constants.ts`:

```typescript
export const VALIDATION = {
  maxCommentLength: 500,
  maxTags: 3,
  minRating: 1,
  maxRating: 5,
  lowRatingThreshold: 3,
};
```

## Key Features Explained

### Star Rating
- **Range**: 1-5 stars
- **Colors**:
  - Unselected: #dfdfdf
  - Hover: #FFA500
  - Low rating (1-3): #ff5757
  - High rating (4-5): #00b359
- Rating can be changed after initial selection
- Accessible with screen reader support

### Conditional Feedback Options
- **Shown**: Only when rating ≤ 3
- **Type**: Single select (radio buttons)
- **Options**:
  - Poor customer service
  - Late delivery
  - Product quality issues
- **Required**: When visible. If the rating is raised above 3, the reason is not sent

### Additional Comments
- **Optional** field
- **Max length**: 500 characters
- **Live character counter**
- Multiline text input

### Tag Selection
- **Multi-select** chip-based interface
- **Max selection**: 3 tags
- **Default tags**: Support, Quality, Delivery, Pricing, Service
- **Optional** field

### Form Validation
- Rating is required
- Feedback option required when rating ≤ 3
- Comments limited to 500 characters
- Maximum 3 tags
- Submit button disabled until valid

### API Integration

**Endpoint**: `POST /api/v1/campaigns/submit-csat-response/`

**Payload**:
```json
{
  "campaign_id": 123,
  "rating": 5,
  "feedback_option": null,
  "additional_comments": "Great service!",
  "tags": ["Support", "Quality"],
  "timestamp": "2026-01-20T10:30:00.000Z",
  "source": "mobile"
}
```

**Mock API**: Until a server is configured, the app simulates a successful response and sends nothing.

### Thank You Screen

**High Rating (4-5)**:
- ✅ Green success icon
- 🎉 Positive thank you message
- Done button

**Low Rating (1-3)**:
- ⚠️ Warning icon
- Empathetic apology message
- Done button
- Contact Support CTA (opens email)

## Accessibility

- ✅ Screen reader support with proper labels
- ✅ Text colours with at least 4.5:1 contrast on their backgrounds
- ✅ Buttons, options and tags at least 44px tall
- ✅ Proper accessibility roles and hints

## Animations

- **Screen transitions**: Slide from right
- **Screen entry**: Fade in + slide in down
- **Star rating**: Scale animation on selection
- **Button press**: Spring scale effect
- **Thank you icon**: Scale-in + subtle rotation

## Code Quality

- ✅ **TypeScript**: Full type safety
- ✅ **Modular architecture**: Reusable components
- ✅ **Clean code**: Well-commented and documented
- ✅ **No web-only APIs**: Pure React Native implementation
- ✅ **Error handling**: Comprehensive try-catch blocks
- ✅ **Form validation**: Zod schema with custom rules

## Development Notes

### Mock API
Responses are mocked only while the placeholder URL is in place. With a real server configured, a failed request shows an error and keeps the form filled in, so no feedback is lost silently.

### Testing
- `npm test` runs the validation and API tests, `npm run typecheck` checks the types
- Test on both iOS and Android
- Verify keyboard behavior on different screen sizes
- Test accessibility with screen readers
- Validate all form states (valid, invalid, loading)

### Customization
- Colors: Update `src/utils/constants.ts`
- Validation: Modify `src/validation/feedbackSchema.ts`
- API: Configure `src/api/config.ts`
- Tags: Add more in `src/utils/constants.ts`

## License

MIT
