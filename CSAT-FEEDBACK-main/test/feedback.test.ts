import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import apiClient, { submitCSATFeedback, transformFormDataToPayload } from '../src/api/feedbackApi';
import API_CONFIG from '../src/api/config';
import { feedbackSchema } from '../src/validation/feedbackSchema';
import type { FeedbackFormData } from '../src/types';

const form = (over: Partial<FeedbackFormData> = {}): FeedbackFormData => ({
  rating: 5,
  feedbackOption: null,
  additionalComments: '',
  tags: [],
  ...over,
});
const valid = (over: object) => feedbackSchema.safeParse({ ...form(), ...over }).success;

const { baseURL } = API_CONFIG;
const { adapter } = apiClient.defaults;
const logError = console.error;
afterEach(() => {
  API_CONFIG.baseURL = baseURL;
  apiClient.defaults.adapter = adapter;
  console.error = logError;
});

test('rating must be a whole number from 1 to 5', () => {
  assert.ok(valid({ rating: 4 }));
  for (const rating of [0, 6, 4.5]) assert.equal(valid({ rating }), false, String(rating));
});

test('a rating of 3 or below needs a reason', () => {
  assert.equal(valid({ rating: 3 }), false);
  assert.ok(valid({ rating: 3, feedbackOption: 'Late delivery' }));
  assert.equal(valid({ rating: 3, feedbackOption: 'Something else' }), false);
});

test('comments and tags are limited', () => {
  assert.ok(valid({ additionalComments: 'x'.repeat(500), tags: ['a', 'b', 'c'] }));
  assert.equal(valid({ additionalComments: 'x'.repeat(501) }), false);
  assert.equal(valid({ tags: ['a', 'b', 'c', 'd'] }), false);
});

test('a complaint picked before raising the rating is not sent', () => {
  assert.equal(transformFormDataToPayload(form({ rating: 5, feedbackOption: 'Late delivery' })).feedback_option, null);
  assert.equal(transformFormDataToPayload(form({ rating: 2, feedbackOption: 'Late delivery' })).feedback_option, 'Late delivery');
});

test('without a configured server the response is mocked and nothing is sent', async () => {
  apiClient.defaults.adapter = async () => assert.fail('no request expected');
  assert.equal((await submitCSATFeedback(form())).success, true);
});

test('with a real server a failure is reported, not turned into a success', async () => {
  API_CONFIG.baseURL = 'https://feedback.invalid';
  console.error = () => {};
  apiClient.defaults.adapter = async () => { throw new Error('server down'); };
  await assert.rejects(submitCSATFeedback(form()), /server down/);
});
