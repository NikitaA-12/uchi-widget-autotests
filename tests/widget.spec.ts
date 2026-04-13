import { test, expect } from '@playwright/test';
import { WidgetPage } from "./widget.page";

test.describe('Uchi.ru widget', () => {
    let widgetPage: WidgetPage;

    test.beforeEach(async ({ page }) => {
        widgetPage = new WidgetPage(page);

        await page.goto('/', { waitUntil: 'domcontentloaded' });

        const cookieButton = page.locator('._UCHI_COOKIE__button').first();
        
        if (await cookieButton.isVisible({ timeout: 5000 }).catch(() => false)) {
            await cookieButton.click();
            await cookieButton.waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
        }
    });

    test('opens successfully', async () => {
        await widgetPage.openWidget();
        await expect(widgetPage.getWidgetBody()).toBeVisible();
    });

    test('has correct title', async () => {
        await widgetPage.openWidget();
        const title = await widgetPage.getTitle();
        expect(title).toContain('База знаний');   
    });

    test('displays popular articles list', async () => {
        await widgetPage.openWidget();
        const articles = await widgetPage.getPopularArticles();
        expect(articles.length).toBeGreaterThan(0);
    });
});