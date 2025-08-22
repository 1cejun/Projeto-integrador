<?php
include 'conectar.php';

$nome = $_POST['nome'];
$email = $_POST['email'];
$mensagem = $_POST['mensagem'];


$sql = "INSERT INTO contatos (nome, email, mensagem) VALUES ('$nome', '$email', '$mensagem')";

if ($conexao->query($sql) === TRUE) {
    echo "Mensagem enviada com sucesso";
} else {
    echo "Erro: Mensagem não enviada" . $conexao->error;
}

$conexao->close();

?>