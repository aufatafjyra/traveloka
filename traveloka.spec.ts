import { test, expect } from '@playwright/test';

test.describe('Assessment', () => {
  test('Find and click the checkbox for Flight Delay Insurance', async ({ page }) => {
    await page.goto('https://www.traveloka.com/en-id/flight/fullsearch?ap=JKTA.SIN&dt=22-2-2026.NA&ps=1.0.0&sc=ECONOMY');
    await page.locator('div').filter({ hasText: /^Singapore AirlinesRp 2\.010\.286$/ }).nth(1).click();
    await page.getByTestId('flight-inventory-card-container-a7686e47192092a38504043bd7ce0a33').getByTestId('flight-inventory-card-button').click();
    await page.getByTestId('button_ticket_option_select_1').click();
    await page.getByTestId('dynamic-component-contact').getByRole('textbox', { name: 'First & middle name (if any)*' }).click();
    await page.getByTestId('dynamic-component-contact').getByRole('textbox', { name: 'First & middle name (if any)*' }).press('CapsLock');
    await page.getByTestId('dynamic-component-contact').getByRole('textbox', { name: 'First & middle name (if any)*' }).fill('Aufa');
    await page.getByTestId('dynamic-component-contact').getByRole('textbox', { name: 'Last name*' }).click();
    await page.getByTestId('dynamic-component-contact').getByRole('textbox', { name: 'Last name*' }).press('CapsLock');
    await page.getByTestId('dynamic-component-contact').getByRole('textbox', { name: 'Last name*' }).fill('Tafjyra');
    await page.getByRole('textbox', { name: 'Phone Number' }).click();
    await page.getByRole('textbox', { name: 'Phone Number' }).fill('85186886608');
    await page.getByRole('textbox', { name: 'Email*' }).click();
    await page.getByRole('textbox', { name: 'Email*' }).fill('aufatafjyra@gmail.com');
    await page.getByLabel('Title*').getByRole('combobox').selectOption('MISS');
    await page.getByTestId('traveler-form-adult').getByRole('textbox', { name: 'First & middle name (if any)*' }).click();
    await page.getByTestId('traveler-form-adult').getByRole('textbox', { name: 'First & middle name (if any)*' }).press('CapsLock');
    await page.getByTestId('traveler-form-adult').getByRole('textbox', { name: 'First & middle name (if any)*' }).fill('Aufa');
    await page.getByTestId('traveler-form-adult').getByRole('textbox', { name: 'Last name*' }).click();
    await page.getByTestId('traveler-form-adult').getByRole('textbox', { name: 'Last name*' }).press('CapsLock');
    await page.getByTestId('traveler-form-adult').getByRole('textbox', { name: 'Last name*' }).fill('Tafjyra');
    await page.getByTestId('day-datepicker').selectOption('29');
    await page.getByTestId('month-datepicker').selectOption('9');
    await page.getByTestId('year-datepicker').selectOption('2000');
    await page.getByLabel('Nationality*').getByRole('combobox').selectOption('ID');
  });
});
