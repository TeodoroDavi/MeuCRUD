import React from "react";
import { Table, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function ProductTable({ products, deleteProduct }) {
    const navigate = useNavigate();
    return (
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Preço</th>
                    <th>Ativo</th>
                    <th>Criado em</th>
                    <th>Atualizado em</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {products.map(p => (
                    <tr key={p.id}>
                        <td>{p.id}</td> 
                        <td>{p.nome}</td>
                        <td>R${p.preco.toFixed(2)}</td>
                        <td>{p.ativo ? "Sim" : "Não"}</td>
                        <td>{p.data_criacao}</td>
                        <td>{p.data_atualizacao}</td>
                        <td>
                            <Button variant="warning" className="me-2"
                                onClick={() => navigate(`/products/edit/${p.id}`)}>
                                Editar
                            </Button>   
                            <Button variant="danger" onClick={() => deleteProduct(p.id)}>
                                Deletar
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>    
        </Table>
    );
} 