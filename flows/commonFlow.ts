import { Page } from "@playwright/test";
import { loginpage } from "../tests/pages/login.page";
import { baseData } from "../data/baseData";
type TestData = typeof baseData;

export async function commonFlow(page: Page, data:TestData) {
    
    const loginPage = new loginpage(page);
    await loginPage.loginfunction(data.url, data.username, data.password);
    
}

