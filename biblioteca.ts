type Livro = {
    ID: string
    Titulo: string
    Ano: number
    Disponibilidade: boolean
    Emprestimo?: Date 
    Devolucao?: Date 
}

let biblioteca: Livro[] = []

function AdicionarLivro(livro: Livro) {
    biblioteca.push(livro)
}

AdicionarLivro({ ID: "001", Titulo: "Dom Casmurro", Ano: 1964, Disponibilidade: true })
AdicionarLivro({ ID: "002", Titulo: "O Alienista", Ano: 1882, Disponibilidade: true })
AdicionarLivro({ 
    ID: "003", 
    Titulo: "Memórias Póstumas de Brás Cubas", 
    Ano: 1881, 
    Disponibilidade: false, 
    Emprestimo: new Date("2025-10-10"), 
    Devolucao: new Date("2025-10-24") 
})
AdicionarLivro({ ID: "004", Titulo: "Grande Sertão: Veredas", Ano: 1956, Disponibilidade: true })
AdicionarLivro({ 
    ID: "005", 
    Titulo: "Capitães da Areia", 
    Ano: 1937, 
    Disponibilidade: false, 
    Emprestimo: new Date("2025-09-28"), 
    Devolucao: new Date("2025-10-12") 
})
AdicionarLivro({ ID: "006", Titulo: "Vidas Secas", Ano: 1938, Disponibilidade: true })
AdicionarLivro({ 
    ID: "007", 
    Titulo: "O Cortiço", 
    Ano: 1890, 
    Disponibilidade: false, 
    Emprestimo: new Date("2025-10-01"), 
    Devolucao: new Date("2025-10-18") 
})
AdicionarLivro({ ID: "008", Titulo: "Iracema", Ano: 1865, Disponibilidade: true })
AdicionarLivro({ ID: "009", Titulo: "A Moreninha", Ano: 1844, Disponibilidade: true })
AdicionarLivro({ 
    ID: "010", 
    Titulo: "O Guarani", 
    Ano: 1857, 
    Disponibilidade: false, 
    Emprestimo: new Date("2025-10-15"), 
    Devolucao: new Date("2025-10-29") 
})


function EmprestarLivro(IDProcurado: string, TituloProcurado?: string, AnoProcurado?: number) {
    const livro = biblioteca.find((l) => l.ID === IDProcurado || l.Titulo === TituloProcurado || l.Ano === AnoProcurado)
     
    if (livro) {
        if (livro.Disponibilidade == true) {
            livro.Disponibilidade = false;
            livro.Emprestimo = new Date();
            console.log(`${livro.Titulo} foi emprestado com sucesso !`)
        } 
        
        else {
            console.log(`${livro.Titulo} ja foi emprestado !`)
        }
    }
}


EmprestarLivro("010")


function VerFilmesDisponiveis() {
    let disponiveis = biblioteca.filter((l) => l.Disponibilidade)
    return disponiveis.map((l) => console.log(`\nID: ${l.ID} \nTitulo: ${l.Titulo}\nAno: ${l.Ano}`))
}


VerFilmesDisponiveis()


function PrazoDeDevolucao(emprestimo: Date, devolucao: Date) {
    const DataEmprestimo = emprestimo
    const DataDevolucao = devolucao
    let DiferencaDeDias = DataDevolucao.getTime() - DataEmprestimo.getTime()
    let ConvertidoDiferencaDeDias = DiferencaDeDias/(1000 * 60 * 60 * 24)

    const LimiteEntrega = 15

    if (ConvertidoDiferencaDeDias > LimiteEntrega) {
        let ValorMulta = (ConvertidoDiferencaDeDias - LimiteEntrega) * 100
        console.log(`Voce tem ${ValorMulta} reais de multa`)
    } 
    
    else {
        console.log("Voce não tem multa")
    }

}

PrazoDeDevolucao(new Date("2025-10-15"), new Date("2025-10-31"))
PrazoDeDevolucao(new Date("2025-10-15"), new Date("2025-10-29"))
