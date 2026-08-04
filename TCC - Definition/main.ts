interface Proposal {
    title: string;
    summary: string;
    objectives: string[];
    scope: string;
    deliverables: string[];
    deadline: string;
}

class ProposalPrototype {
    private proposal: Proposal;

    constructor(proposal: Proposal) {
        this.proposal = proposal;
    }

    public getSummary(): string {
        return `Proposta: ${this.proposal.title}\n` +
            `Resumo: ${this.proposal.summary}\n` +
            `Objetivos: ${this.proposal.objectives.join(', ')}\n` +
            `Escopo: ${this.proposal.scope}\n` +
            `Entregáveis: ${this.proposal.deliverables.join(', ')}\n` +
            `Prazo: ${this.proposal.deadline}`;
    }

    public updateDeadline(newDeadline: string): void {
        this.proposal.deadline = newDeadline;
    }

    public addObjective(objective: string): void {
        this.proposal.objectives.push(objective);
    }
}

function createBasicProposal(): Proposal {
    return {
        title: 'Proposta de Definição do TCC',
        summary: 'Protótipo básico para a definição de um Trabalho de Conclusão de Curso.',
        objectives: [
            'Definir o problema a ser resolvido',
            'Estabelecer objetivos gerais e específicos',
            'Listar entregáveis principais'
        ],
        scope: 'Criar um protótipo mínimo viável para validar a proposta do TCC.',
        deliverables: [
            'Documento de proposta',
            'Fluxo de trabalho básico',
            'Protótipo mínimo funcional'
        ],
        deadline: '2026-12-31'
    };
}

function main(): void {
    const proposal = createBasicProposal();
    const prototype = new ProposalPrototype(proposal);

    console.log(prototype.getSummary());

    prototype.addObjective('Revisar e ajustar a proposta com base em feedback');
    prototype.updateDeadline('2027-01-31');

    console.log('\nAtualização do protótipo:');
    console.log(prototype.getSummary());
}

main();
