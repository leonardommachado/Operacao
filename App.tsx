
import React, { useState } from 'react';
import { OPERATIONS_DATABASE } from './constants';
import { AgriculturalOperation } from './types';
import AutocompleteInput from './components/AutocompleteInput';

const App: React.FC = () => {
  const [selectedOperation, setSelectedOperation] = useState<AgriculturalOperation | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-slate-50 to-emerald-100 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center transition-colors duration-300">
      
      {/* Header Section */}
      <div className="max-w-md w-full text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-emerald-600 rounded-2xl shadow-lg mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
          Operações Comboios
        </h1>
        <p className="mt-3 text-lg text-slate-600">
          Pesquise rapidamente o código de serviço para suas operações.
        </p>
      </div>

      {/* Main Card */}
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-2xl p-8 border border-white/50 backdrop-blur-sm transition-colors duration-300">
        <div className="space-y-8">
          {/* Input Section */}
          <div>
            <AutocompleteInput
              label="Operações Agrícolas"
              placeholder="Ex: CORTE CANA, FERTILIZANTES..."
              options={OPERATIONS_DATABASE}
              onSelect={(item) => setSelectedOperation(item)}
            />
          </div>

          {/* Result Section */}
          <div className="pt-6 border-t border-slate-100">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Código
            </label>
            <div className={`
              w-full h-24 flex items-center justify-center rounded-2xl transition-all duration-300
              ${selectedOperation 
                ? 'bg-emerald-600 text-white shadow-inner scale-100' 
                : 'bg-slate-50 text-slate-300 scale-98 border-2 border-dashed border-slate-200'}
            `}>
              {selectedOperation ? (
                <div className="text-center">
                  <span className="text-5xl font-black tracking-widest animate-in zoom-in fade-in duration-300">
                    {selectedOperation.id}
                  </span>
                  <div className="text-xs uppercase font-bold tracking-widest mt-1 opacity-80">
                    Identificador Único
                  </div>
                </div>
              ) : (
                <span className="text-lg font-medium italic">
                  Aguardando seleção...
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Info Box */}
        {selectedOperation && (
          <div className="mt-8 bg-slate-50 rounded-xl p-4 flex items-start space-x-3 border border-slate-200 animate-in slide-in-from-bottom-4 fade-in duration-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-sm font-medium text-slate-800">Operação Localizada</p>
              <p className="text-xs text-slate-600 mt-0.5">
                Você selecionou "{selectedOperation.description}". Use o código acima para registros técnicos e administrativos.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer / Stats */}
      <div className="mt-12 flex flex-col items-center space-y-4">
        <div className="text-slate-500 text-sm font-medium flex items-center space-x-2">
          <span>Banco de dados:</span>
          <span className="px-3 py-1 bg-white rounded-full shadow-sm border border-slate-200">
            {OPERATIONS_DATABASE.length} operações cadastradas
          </span>
        </div>
        
        <div className="text-slate-400 text-xs font-semibold tracking-wide uppercase">
          Desenvolvido por: <span className="text-emerald-600">Leonardo Machado</span>
        </div>
      </div>
    </div>
  );
};

export default App;
