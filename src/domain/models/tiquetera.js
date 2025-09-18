class tiquetera {
    constructor({ nrotiquetera, cliente, saldo, totalTransacciones }) {
        this.nrotiquetera = nrotiquetera;
        this.cliente = cliente;
        this.saldo = saldo;
        this.totalTransacciones = totalTransacciones;
        this.observaciones = observaciones || [];
    }
}

export default tiquetera;
