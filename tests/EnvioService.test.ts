import { EnvioService } from "../src/EnvioService";

describe("EnvioService", () => {

  
  it("deve retornar sucesso quando envio for válido", () => {
    
    const mockTransportadora = {
      enviar: jest.fn().mockReturnValue(true)
    };
    const service = new EnvioService(mockTransportadora);

    
    const resultado = service.processarEnvio(10, "12345-000");

    
    expect(resultado).toBe("Envio processado com sucesso");
    expect(mockTransportadora.enviar).toHaveBeenCalled();
    expect(mockTransportadora.enviar).toHaveBeenCalledWith(10, "12345-000", 20);
  });

  
  it("deve lançar erro se CEP estiver vazio", () => {
    const mockTransportadora = {
      enviar: jest.fn()
    };
    const service = new EnvioService(mockTransportadora);

    expect(() => {
      service.processarEnvio(10, "");
    }).toThrow("CEP obrigatório");

    expect(mockTransportadora.enviar).not.toHaveBeenCalled();
  });

  
  it("deve lançar erro se peso for maior que 50kg", () => {
    const mockTransportadora = {
      enviar: jest.fn()
    };
    const service = new EnvioService(mockTransportadora);

    expect(() => {
      service.processarEnvio(60, "12345-000");
    }).toThrow("Peso excede o limite permitido");

    expect(mockTransportadora.enviar).not.toHaveBeenCalled();
  });

  
  it("deve lançar erro se transportadora recusar", () => {
    const mockTransportadora = {
      enviar: jest.fn().mockReturnValue(false)
    };
    const service = new EnvioService(mockTransportadora);

    expect(() => {
      service.processarEnvio(10, "12345-000");
    }).toThrow("Envio recusado pela transportadora");

    expect(mockTransportadora.enviar).toHaveBeenCalled();
  });

  
  it("deve chamar enviar usando spy", () => {
    class TransportadoraReal {
      enviar() {
        return true;
      }
    }

    const transportadora = new TransportadoraReal();
    const spy = jest.spyOn(transportadora, "enviar");

    const service = new EnvioService(transportadora);
    service.processarEnvio(10, "12345-000");

    expect(spy).toHaveBeenCalled();
  });

});