import axios from "axios";

class RevenueService {

    constructor() {

        this.client = axios.create({

            baseURL: process.env.REVENUE_API_URL,

            headers: {

                "x-api-key": process.env.REVENUE_API_KEY

            }

        });

    }

    async getDashboard(month, scope = "mtd") {

        const response = await this.client.get("", {

            params: {

                month,

                scope

            }

        });

        return response.data;

    }

}

export default new RevenueService();
