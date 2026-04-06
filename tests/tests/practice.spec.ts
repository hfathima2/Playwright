import {test} from "@playwright/test"
import { scenarios } from "../../data/scenarios"
import { baseData } from "../../data/baseData"
import { commonFlow } from "../../flows/commonFlow"

scenarios.forEach((scenario) =>{

    test(scenario.name, async ({page}) =>{
        const finalData = {
            ...baseData,
            ...scenario.override
        };

        await commonFlow(page, finalData);
    })
})