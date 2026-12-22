import API from "@/libs/axios";
import endpoint from "./endpoint";

const SettingService = {

    find: () => API.get(`${endpoint.SETTING}`)
}
export default SettingService