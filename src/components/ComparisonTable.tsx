import type { AIModel } from '../data/models';

interface Props {
  models: AIModel[];
}

export const ComparisonTable = ({ models }: Props) => {
  return (
    <div className="overflow-x-auto bg-white border border-gray-200">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="p-4 font-semibold text-gray-700 text-sm">Modelo</th>
            <th className="p-4 font-semibold text-gray-700 text-sm">Empresa</th>
            <th className="p-4 font-semibold text-gray-700 text-sm">Tipo</th>
            <th className="p-4 font-semibold text-gray-700 text-sm">Contexto Máx.</th>
            <th className="p-4 font-semibold text-gray-700 text-sm">Saída Máx.</th>
            <th className="p-4 font-semibold text-gray-700 text-sm whitespace-nowrap">Acesso BR</th>
          </tr>
        </thead>
        <tbody>
          {models.map((model) => (
            <tr key={model.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td className="p-4 font-medium text-gray-800 flex items-center gap-3">
                <img src={model.logo} alt={model.name} className="w-6 h-6 object-contain" />
                <span className="whitespace-nowrap">{model.name}</span>
              </td>
              <td className="p-4 text-gray-600 text-sm">{model.provider}</td>
              <td className="p-4">
                <span className={`px-2.5 py-1 rounded-sm text-[10px] uppercase font-bold tracking-wider border ${
                  model.type === 'Open-weight' 
                    ? 'bg-green-50 text-green-700 border-green-100' 
                    : 'bg-blue-50 text-blue-700 border-blue-100'
                }`}>
                  {model.type}
                </span>
              </td>
              <td className="p-4 text-gray-600 text-sm whitespace-nowrap">{model.contextMax}</td>
              <td className="p-4 text-gray-600 text-sm whitespace-nowrap">{model.outputMax}</td>
              <td className="p-4 text-gray-600 text-sm whitespace-nowrap">{model.accessBR}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
