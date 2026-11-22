import {Banner} from "../../components/Banner/Banner.tsx";
import {FilterPanel} from "../../components/FilterPanel/FilterPanel.tsx";
import {MoviesGrid} from "../../components/MoviesGrid/MoviesGrid.tsx";
import {Layout} from "antd";

const {Content} = Layout;

export const CatalogPage = () => {
    return (
        <div>
            <Content className="p-4 md:p-8 max-w-7xl mx-auto w-full">
                <Banner/>
                <FilterPanel/>
                <MoviesGrid/>
            </Content>
        </div>
    );
};