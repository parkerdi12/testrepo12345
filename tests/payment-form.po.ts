import { Page, Locator } from "@playwright/test";

export class PaymentFormPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async login(email: string, password: string) {
    // Переход на страницу авторизации
    await this.page.goto("https://app.stage.p.ab-payments.ru/auth");

    // Заполнение формы авторизации
    await this.page.fill('input[type="email"]', email);
    await this.page.fill('input[type="password"]', password);

    // Нажатие кнопки входа
    await this.page.click('button[type="submit"]');

    // Ожидание завершения авторизации
    await this.page.waitForLoadState("networkidle");
  }

  async selectCurrency(currency: string) {
    // Открытие селектора валюты
    await this.page.click(".el-select.input-select__select.select__width");

    // Выбор нужной валюты
    await this.page.getByText("CNY", { exact: true }).click();
  }

  async enterAmountToReceive(amount: string) {
    // Ввод суммы в поле "Сумма к получению"
    await this.page.fill("#el-id-587-28", amount);
  }

  getContinueButton(): Locator {
    return this.page.locator('[data-cy="btn--continue"]');
  }

  getErrorMessage(): Locator {
    return this.page.locator('[data-cy="hint-message"]');
  }

  async isContinueButtonEnabled(): Promise<boolean> {
    return await this.getContinueButton().isEnabled();
  }
}
