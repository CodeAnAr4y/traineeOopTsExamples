type ItemType = "beauty" | "tech" | "food";

type Tag = `#${string}`;

interface Item {
  id: number;
  title: string;
  description: string;
  type: ItemType;
  tags?: Tag[];
}

const items: Item[] = [
  {
    id: 1,
    title: "Item 1",
    description: "Description 1",
    type: "beauty",
    tags: ["#qwe", "#asd"],
  },
  { id: 2, title: "Item 2", description: "Description 2", type: "tech" },
  { id: 3, title: "Item 3", description: "Description 3", type: "food" },
  { id: 4, title: "Item 4", description: "Description 4", type: "tech" },
];

interface ItemsApiPaginatedRequest {
  page: number;
  itemsPerPage: number;
}
interface ItemsApiPaginatedResponse<T> {
  data: T[];
  page: number;
  itemsPerPage: number;
  totalPages: number;
}

type ItemKeys = keyof Item;

// KEYOF
function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// TYPEOF
const config = {
  host: "localhost",
  port: 3000,
  secure: false,
};

type Config = typeof config;
type ConfigKey = keyof typeof config;

// с функциями (typeof)

function createUser(name: string, password: string) {
  return {
    id: Math.random(),
    name,
    password,
  };
}

type CreateUserReturn = ReturnType<typeof createUser>;

// typeof as const
const ROUTES = {
  home: "/",
  about: "/about",
  contact: "/contact",
} as const;

type Routes = typeof ROUTES;

type RouteValues = (typeof ROUTES)[keyof typeof ROUTES];

type RouteKeys = keyof typeof ROUTES;
