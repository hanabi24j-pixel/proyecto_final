import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PagoService } from './pago.service';
import { Pago } from './entities/pago.entity';
import { Envio } from '../envio/entities/envio.entity';

describe('PagoService', () => {
  let service: PagoService;

  const mockPagoRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  const mockEnvioRepository = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PagoService,
        { provide: getRepositoryToken(Pago), useValue: mockPagoRepository },
        { provide: getRepositoryToken(Envio), useValue: mockEnvioRepository },
      ],
    }).compile();

    service = module.get<PagoService>(PagoService);
    jest.clearAllMocks();
  });

  it('debe estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('findAllPagos', () => {
    it('debe retornar todos los pagos', async () => {
      const pagos = [{ id: 1 }];
      mockPagoRepository.find.mockResolvedValue(pagos);

      const result = await service.findAllPagos();

      expect(result).toEqual(pagos);
    });
  });

  describe('findOnePago', () => {
    it('debe retornar un pago por ID', async () => {
      const pago = { id: 1 };
      mockPagoRepository.findOne.mockResolvedValue(pago);

      const result = await service.findOnePago(1);

      expect(result).toEqual(pago);
    });
  });

  describe('createPago', () => {
    it('debe crear un pago', async () => {
      const dto = { monto: 50, metodo_pago: 'Efectivo' };
      const pago = { id: 1, ...dto, envioId: 1, estado: 'Pagado' };
      mockEnvioRepository.findOne.mockResolvedValue({ id: 1 });
      mockPagoRepository.create.mockReturnValue(pago);
      mockPagoRepository.save.mockResolvedValue(pago);

      const result = await service.createPago(1, dto as any);

      expect(result).toEqual(pago);
    });
  });
});