import { EmployeeMinInterface } from "./employees-interfaces";

export interface CardInterface {
    id: number;
    number: string;
    id_empleado: number;
    status: string;
}

export interface CardListResponse {
    message:    string;
    statusCode: number;
    error:      boolean;
    data:       CardInterface[];
}

export interface CardResponse {
    message:    string;
    statusCode: number;
    error:      boolean;
    data:       CardInterface;
}