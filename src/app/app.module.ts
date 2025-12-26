import { NgModule } from "@angular/core";
import { AppComponent } from "./app";
import { HeaderComponent } from "./header-component/header-component";
import { BrowserModule } from "@angular/platform-browser";
import { UserInputModule } from "./user-input/user-input.module";
import { InvestmentResults } from "./investment-results/investment-results";

@NgModule({
    declarations:[AppComponent,HeaderComponent,InvestmentResults],
    bootstrap:[AppComponent],
    imports:[BrowserModule,UserInputModule]
})
export class AppModule {

}

