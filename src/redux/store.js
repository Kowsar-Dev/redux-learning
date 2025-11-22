import { configureStore } from "@reduxjs/toolkit";
import addCard from "./slice"

const store = configureStore ({
    reducer : {
        cart : addCard
    }

})
export default store ;