import config from '../app.config';

const actual = jest.requireActual('expo-constants');
// Jest gives the app no settings of its own, so it gets the real ones.
module.exports = { ...actual, __esModule: true, default: Object.create(actual.default, { expoConfig: { value: config } }) };
