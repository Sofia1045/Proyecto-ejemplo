export interface EmployeeInterface {
    id: number;
    nombre: string;
    correo: string;
    telefono: number;
}

export interface EmployeeListResponse {
    message:    string;
    statusCode: number;
    error:      boolean;
    data:       EmployeeInterface[];
}

export interface EmployeeResponse {
    message:    string;
    statusCode: number;
    error:      boolean;
    data:       EmployeeInterface;
}

export interface EmployeeListMinResponse {
    message:    string;
    statusCode: number;
    error:      boolean;
    data:       EmployeeInterface [];
}

export interface EmployeeMinInterface {
    id: number;
    nombre: string;
}