import { countryExtractor } from "./language_spoken";
import { it, expect } from '@jest/globals';

it("converts array of country data objects to array of countries", () => {
  const inputObject = [
    { name: "Argentina", capital: "Buenos Aires" },
    { name: "Belize", capital: "Belmopan" },
    { name: "Bolivia", capital: "Sucre" }
  ];

  const expectedValue = ["Argentina", "Belize", "Bolivia"];

  const actual = countryExtractor(inputObject);

  expect(actual).toEqual(expectedValue);
});