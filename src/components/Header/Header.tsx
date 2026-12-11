import {Badge, Input, Layout, Menu} from "antd";
import {SearchOutlined} from "@ant-design/icons";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {fetchMovies, searchMovies, setSearchQuery} from "../../store/moviesSlice.ts";
import {NavLink, useLocation, useNavigate} from "react-router";
import {Bookmark} from "lucide-react";

const {Header} = Layout;
const menuConfig = [
    {key: 'catalog', path: '/', label: 'Каталог'},
    {key: 'my-lists', path: '/my-lists', label: 'Мої списки'},
];

export const AppHeader = () => {
    const dispatch = useAppDispatch();
    const {pathname} = useLocation();
    const navigate = useNavigate();
    const handleSearch = (value: string) => {
        if (value.trim() === '') {
            dispatch(setSearchQuery(''));
            dispatch(fetchMovies({pageNum: 1, isLoadMore: false}));
        } else {
            dispatch(setSearchQuery(value));
            dispatch(searchMovies({pageNum: 1, searchQuery: value}));
        }
        if (pathname !== '/') {
            navigate('/');
        }
    };

    const activeMenuItem = menuConfig.find((menuItem) => {
        return menuItem.path === pathname;
    })

    const myListAmount = useAppSelector((state) => (state.userLists.userLists.length));

    return (
        <>
            <Header className="bg-slate-900 border-b border-slate-800 px-8 sticky top-0 z-50">
                <div className="flex justify-between items-center w-full h-full max-w-7xl mx-auto">
                    <div className="flex items-center">
                        <div className="flex items-center gap-2 text-white font-bold text-lg pr-[15px]">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                 viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor"
                                 strokeWidth="2"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                                 className="w-6 h-6 text-red-600"
                                 aria-hidden="true">
                                <rect width="18" height="18" x="3" y="3" rx="2"></rect>
                                <path d="M7 3v18"></path>
                                <path d="M3 7.5h4"></path>
                                <path d="M3 12h18"></path>
                                <path d="M3 16.5h4"></path>
                                <path d="M17 3v18"></path>
                                <path d="M17 7.5h4"></path>
                                <path d="M17 16.5h4"></path>
                            </svg>
                            <span
                                className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-red-500 bg-clip-text text-transparent">
                                    MovieTracker
                                </span>
                        </div>
                        <Menu
                            mode="horizontal"
                            disabledOverflow={true}
                            style={{borderBottom: 'none', background: 'transparent'}}
                            className="min-w-[300px] font-medium"
                            selectedKeys={activeMenuItem?.key ? [activeMenuItem.key] : []}
                            items={menuConfig.map((menuItem) => (
                                {
                                    key: menuItem.key,
                                    label: (
                                        <NavLink to={menuItem.path}>
                                            {menuItem.key === 'my-lists' ?
                                                <Badge count={myListAmount} offset={[10, 0]} size="small">
                                                    <span>{menuItem.label}</span>
                                                </Badge> :
                                                <span>{menuItem.label}</span>
                                            }
                                        </NavLink>
                                    ),
                                    icon: <Bookmark className="w-4 h-4" />
                                }
                            ))}
                        />
                    </div>
                    <Input.Search
                        placeholder="Пошук фільмів..."
                        prefix={<SearchOutlined className="text-slate-400 mr-1"/>}
                        allowClear
                        size="middle"
                        className="!rounded-full !w-64 !h-8"
                        onSearch={handleSearch}
                    />
                </div>
            </Header>
        </>
    );
};