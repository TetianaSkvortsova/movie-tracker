import {UserLists} from "../../components/UserLists/UserLists.tsx";
import {Content} from "antd/es/layout/layout";

export const MyListsPage = () => {
    return (
        <div>
            <Content className="p-4 md:p-8 max-w-7xl mx-auto w-full">
                <UserLists />
            </Content>
        </div>
    );
};