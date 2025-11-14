#include <iostream>
#include <string>
#include <vector>
using namespace std;

/*
---------------------------------------------------------
UNIDAD 5 - ACTIVIDAD 1
---------------------------------------------------------
TIPO DE PROGRAMACIÓN UTILIZADA
---------------------------------------------------------

---------------------------------------------------------
*/

/// Representa un usuario del sistema
struct User {
    int id;
    string name;
    string email;
};

/// Representa un producto dentro del catálogo
struct Product {
    int id;
    string name;
    double price;
};

/// Interfaz que define las operaciones CRUD de usuarios
class IUserService {
public:
    virtual vector<User> GetAllUsers() const = 0;
    virtual User GetUserById(int id) const = 0;
    virtual int CreateUser(const User& user) = 0;
    virtual bool UpdateUser(int id, const User& user) = 0;
    virtual bool DeleteUser(int id) = 0;
};

/// Interfaz que define las operaciones del catálogo de productos
class IProductCatalog {
public:
    virtual vector<Product> SearchProducts(const string& keyword) const = 0;
    virtual Product GetProductById(int id) const = 0;
    virtual bool UpdateStock(int productId, int newStock) = 0;
};

/*
---------------------------------------------------------
DOCUMENTACIÓN ESTRUCTURADA - IUserService
---------------------------------------------------------

Endpoint: /IUserService/GetAllUsers
Método HTTP: GET
Formato Serialización: JSON
Cabecera entrada: -
Cabecera salida: -
Estructura de datos IN: -
Estructura de datos OUT:
[
    {
        "id": 2,
        "name": "example",
        "email": "example@example.com"
    }
]
Estructura de datos ERR:
{
    "type": "error",
    "description": "Error retrieving users"
}


Endpoint: /IUserService/GetUserById
Método HTTP: GET
Formato Serialización: JSON
Cabecera entrada: -
Cabecera salida: -
Estructura de datos IN:
{
    "id": 7
}
Estructura de datos OUT:
{
    "id": -1,
    "name": "none",
    "email": "none@example.com"
}
Estructura de datos ERR:
{
    "type": "error",
    "description": "User not found"
}


Endpoint: /IUserService/CreateUser
Método HTTP: POST
Formato Serialización: JSON
Estructura de datos IN:
{
    "name": "John Doe",
    "email": "john@example.com"
}
Estructura de datos OUT:
{
    "id": 8
}
Estructura de datos ERR:
{
    "type": "error",
    "description": "User creation failed"
}


Endpoint: /IUserService/UpdateUser
Método HTTP: PUT
Formato Serialización: JSON
Estructura de datos IN:
{
    "id": 8,
    "name": "John Updated",
    "email": "john.updated@example.com"
}
Estructura de datos OUT:
{
    "success": true
}
Estructura de datos ERR:
{
    "type": "error",
    "description": "Update failed"
}


Endpoint: /IUserService/DeleteUser
Método HTTP: DELETE
Formato Serialización: JSON
Estructura de datos IN:
{
    "id": 8
}
Estructura de datos OUT:
{
    "success": true
}
Estructura de datos ERR:
{
    "type": "error",
    "description": "User not found or could not be deleted"
}
---------------------------------------------------------
*/

/*
---------------------------------------------------------
DOCUMENTACIÓN ESTRUCTURADA - IProductCatalog
---------------------------------------------------------

Endpoint: /IProductCatalog/SearchProducts
Método HTTP: GET
Formato Serialización: JSON
Estructura de datos IN:
{
    "keyword": "cleaner"
}
Estructura de datos OUT:
[
    {
        "id": 10,
        "name": "Glass Cleaner",
        "price": 299.99
    },
    {
        "id": 11,
        "name": "Surface Sanitizer",
        "price": 199.50
    }
]
Estructura de datos ERR:
{
    "type": "error",
    "description": "No products found"
}


Endpoint: /IProductCatalog/GetProductById
Método HTTP: GET
Formato Serialización: JSON
Estructura de datos IN:
{
    "id": 10
}
Estructura de datos OUT:
{
    "id": 10,
    "name": "Glass Cleaner",
    "price": 299.99
}
Estructura de datos ERR:
{
    "type": "error",
    "description": "Product not found"
}


Endpoint: /IProductCatalog/UpdateStock
Método HTTP: PUT
Formato Serialización: JSON
Estructura de datos IN:
{
    "productId": 10,
    "newStock": 35
}
Estructura de datos OUT:
{
    "success": true
}
Estructura de datos ERR:
{
    "type": "error",
    "description": "Stock update failed"
}
---------------------------------------------------------
*/

// Clase ejemplo que implementa IUserService
class UserService : public IUserService {
private:
    vector<User> users;
public:
    vector<User> GetAllUsers() const override {
        return users;
    }

    User GetUserById(int id) const override {
        for (auto& u : users)
            if (u.id == id) return u;
        return { -1, "none", "none@example.com" };
    }

    int CreateUser(const User& user) override {
        users.push_back(user);
        return user.id;
    }

    bool UpdateUser(int id, const User& user) override {
        for (auto& u : users) {
            if (u.id == id) {
                u = user;
                return true;
            }
        }
        return false;
    }

    bool DeleteUser(int id) override {
        for (size_t i = 0; i < users.size(); ++i) {
            if (users[i].id == id) {
                users.erase(users.begin() + i);
                return true;
            }
        }
        return false;
    }
};

// Clase ejemplo que implementa IProductCatalog
class ProductCatalog : public IProductCatalog {
private:
    vector<Product> products;
public:
    vector<Product> SearchProducts(const string& keyword) const override {
        vector<Product> found;
        for (auto& p : products)
            if (p.name.find(keyword) != string::npos)
                found.push_back(p);
        return found;
    }

    Product GetProductById(int id) const override {
        for (auto& p : products)
            if (p.id == id) return p;
        return { -1, "none", 0.0 };
    }

    bool UpdateStock(int productId, int newStock) override {
        // Simulación simple
        return newStock >= 0;
    }
};

// Programa principal
int main() {
    cout << "Ejemplo de Programación Orientada a Objetos (C++)" << endl;
    cout << "Interfaz IUserService e IProductCatalog documentadas como servicios REST." << endl;

    // Crear servicio de usuarios
    UserService service;
    service.CreateUser({1, "Julian", "julian@example.com"});

    User u = service.GetUserById(1);
    cout << "Usuario encontrado: " << u.name << " (" << u.email << ")" << endl;

    return 0;
}
