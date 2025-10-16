import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.jsx'
import { Download, Plus, Trash2, Database, FileSpreadsheet } from 'lucide-react'
import './App.css'
import baseDataImport from './base_dados.json'

// Dados iniciais
const initialPeriodos = [
  'JANEIRO/2025', 'FEVEREIRO/2025', 'MARCO/2025', 'ABRIL/2025', 
  'MAIO/2025', 'JUNHO/2025', 'JULHO/2025', 'AGOSTO/2025',
  'SETEMBRO/2025', 'OUTUBRO/2025', 'NOVEMBRO/2025', 'DEZEMBRO/2025'
]

const initialClientes = ['FGL', 'IBM', 'NCR', 'PHILIPS', 'PROXXI', 'SIEMENS', 'SONOVA', 'TBNET', 'TECBAN', 'VARIAN', 'WESTCON']

const initialServicos = [
  'ARMAZENAGEM', 'SERVICOS EVENTUAIS', 'VOLUMETRIA', 'TRANSPORTE LOCAL DEDICADO',
  'VEICULOS (DELIVERY) LOGISTICA', 'VOLUMETRIA (MIS DELL)', 'MAO DE OBRA MENSAL',
  'ARMAZENAGEM DE ATM\'s (MAQUINAS) + LOCACAO DE AREA', 'ARMAZENAGEM E MANUSEIO',
  'LOCACAO DE AREA', 'LOCKER', 'SEGURO GARANTIA', 'SERVICOS DE RIO', 'VEICULOS (DE',
  'TRANSPORTE', 'MAO DE OBRA'
]

const initialLocais = [
  'RIO', 'BEL', 'BHZ', 'BSB', 'CPQ', 'CWB', 'FLN', 'MAO', 'MCZ', 'POA',
  'PRC/LASTRO', 'REC', 'SLZ', 'SSA', 'THE', 'VIX', 'RIO/SAO', 'SAO', 'FOR', 'GYN',
  'GRU', 'SAO IMCP (IN', 'COTIA', 'COTIA II', 'COTIA III', 'REC II', 'REC III',
  'COTIA IV', 'BALNEARIO CA', 'MCP', 'GYN II', 'JUNDIAI', '(SP) SOROCAB',
  'CABO FRIO', 'CGR', 'ESTOQUE CEN', 'RAO', 'SJK', 'SSZ', 'VILA MARIA (',
  'BR', 'RECURSO I', 'RECURSO II', 'RECURSO III', 'RECURSO IV'
]

// BASE de dados inicial (importada do JSON completo)
const initialBase = baseDataImport

function App() {
  // Estados para gerenciar os dados
  const [periodos, setPeriodos] = useState(() => {
    const saved = localStorage.getItem('periodos')
    return saved ? JSON.parse(saved) : initialPeriodos
  })
  
  const [clientes, setClientes] = useState(() => {
    const saved = localStorage.getItem('clientes')
    return saved ? JSON.parse(saved) : initialClientes
  })
  
  const [servicos, setServicos] = useState(() => {
    const saved = localStorage.getItem('servicos')
    return saved ? JSON.parse(saved) : initialServicos
  })
  
  const [locais, setLocais] = useState(() => {
    const saved = localStorage.getItem('locais')
    return saved ? JSON.parse(saved) : initialLocais
  })
  
  const [base, setBase] = useState(initialBase)

  // Efeito para salvar a base no localStorage apenas quando ela é modificada
  useEffect(() => {
    localStorage.setItem('base', JSON.stringify(base))
  }, [base])
  
  const [registros, setRegistros] = useState(() => {
    const saved = localStorage.getItem('registros')
    return saved ? JSON.parse(saved) : []
  })

  // Estados do formulário
  const [formData, setFormData] = useState({
    id: '',
    periodo: '',
    cliente: '',
    servico: '',
    local: ''
  })

  // Estado para controlar o fluxo do formulário
  const [formStatus, setFormStatus] = useState('inicial') // 'inicial', 'preenchendo', 'gravado'
  const [formEnabled, setFormEnabled] = useState(false)

  // Estados para novos itens
  const [novoPeriodo, setNovoPeriodo] = useState('')
  const [novoCliente, setNovoCliente] = useState('')
  const [novoServico, setNovoServico] = useState('')
  const [novoLocal, setNovoLocal] = useState('')

  // Estados para gerenciamento da BASE
  const [novoIdBase, setNovoIdBase] = useState('')
  const [novoClienteBase, setNovoClienteBase] = useState('')
  const [novoServicoBase, setNovoServicoBase] = useState('')
  const [novoLocalBase, setNovoLocalBase] = useState('')

  // Salvar dados no localStorage sempre que mudarem
  useEffect(() => {
    localStorage.setItem('periodos', JSON.stringify(periodos))
  }, [periodos])

  useEffect(() => {
    localStorage.setItem('clientes', JSON.stringify(clientes))
  }, [clientes])

  useEffect(() => {
    localStorage.setItem('servicos', JSON.stringify(servicos))
  }, [servicos])

  useEffect(() => {
    localStorage.setItem('locais', JSON.stringify(locais))
  }, [locais])

  useEffect(() => {
    localStorage.setItem('base', JSON.stringify(base))
  }, [base])

  useEffect(() => {
    localStorage.setItem('registros', JSON.stringify(registros))
  }, [registros])

  // Função para lidar com mudança de ID
  const handleIdChange = (value) => {
    const selectedItem = base.find(item => item.id === value)
    if (selectedItem) {
      setFormData({
        id: value,
        periodo: formData.periodo,
        cliente: selectedItem.cliente,
        servico: selectedItem.servico,
        local: selectedItem.localidade
      })
    }
  }

  // Função para iniciar novo registro
  const handleIniciar = () => {
    setFormEnabled(true)
    setFormStatus('preenchendo')
  }

  // Função para gravar registro
  const handleGravar = (e) => {
    e.preventDefault()
    if (formData.id && formData.periodo && formData.cliente && formData.servico && formData.local) {
      const novoRegistro = {
        ...formData,
        timestamp: new Date().toISOString(),
        dataHora: new Date().toLocaleString('pt-BR')
      }
      setRegistros([...registros, novoRegistro])
      
      // Limpar formulário
      setFormData({
        id: '',
        periodo: '',
        cliente: '',
        servico: '',
        local: ''
      })
      
      setFormStatus('gravado')
      setFormEnabled(false)
      alert('✅ Registro gravado com sucesso!')
    } else {
      alert('⚠️ Por favor, preencha todos os campos!')
    }
  }

  // Função para incluir novo registro
  const handleIncluirNovo = () => {
    setFormEnabled(true)
    setFormStatus('preenchendo')
  }

  // Função para finalizar o dia
  const handleFinalizar = () => {
    setFormStatus('inicial')
    setFormEnabled(false)
    alert('✅ Registros do dia finalizados! Total de registros salvos: ' + registros.length)
  }

  // Funções para adicionar novos itens às listas
  const adicionarPeriodo = () => {
    if (novoPeriodo && !periodos.includes(novoPeriodo)) {
      setPeriodos([...periodos, novoPeriodo])
      setNovoPeriodo('')
    }
  }

  const adicionarCliente = () => {
    if (novoCliente && !clientes.includes(novoCliente)) {
      setClientes([...clientes, novoCliente].sort())
      setNovoCliente('')
    }
  }

  const adicionarServico = () => {
    if (novoServico && !servicos.includes(novoServico)) {
      setServicos([...servicos, novoServico])
      setNovoServico('')
    }
  }

  const adicionarLocal = () => {
    if (novoLocal && !locais.includes(novoLocal)) {
      setLocais([...locais, novoLocal].sort())
      setNovoLocal('')
    }
  }

  // Função para adicionar item à BASE
  const adicionarItemBase = () => {
    if (novoIdBase && novoClienteBase && novoServicoBase && novoLocalBase) {
      const novoItem = {
        id: novoIdBase,
        cliente: novoClienteBase,
        servico: novoServicoBase,
        localidade: novoLocalBase
      }
      setBase([...base, novoItem])
      setNovoIdBase('')
      setNovoClienteBase('')
      setNovoServicoBase('')
      setNovoLocalBase('')
      alert('Item adicionado à BASE com sucesso!')
    } else {
      alert('Preencha todos os campos para adicionar à BASE!')
    }
  }

  // Função para remover item da BASE
  const removerItemBase = (id) => {
    if (confirm(`Deseja realmente remover o item com ID ${id}?`)) {
      setBase(base.filter(item => item.id !== id))
    }
  }

  // Função para remover registro
  const removerRegistro = (index) => {
    if (confirm('Deseja realmente remover este registro?')) {
      setRegistros(registros.filter((_, i) => i !== index))
    }
  }

  // Função para exportar registros para CSV
  const exportarParaCSV = () => {
    if (registros.length === 0) {
      alert('Não há registros para exportar!')
      return
    }

    const headers = ['ID', 'PERÍODO', 'CLIENTE', 'SERVIÇO', 'LOCAL', 'DATA/HORA']
    const csvContent = [
      headers.join(','),
      ...registros.map(r => 
        `${r.id},${r.periodo},${r.cliente},${r.servico},${r.local},${r.dataHora}`
      )
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `registros_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Função para exportar BASE para CSV
  const exportarBaseParaCSV = () => {
    if (base.length === 0) {
      alert('Não há dados na BASE para exportar!')
      return
    }

    const headers = ['ID', 'CLIENTE', 'SERVIÇO', 'LOCALIDADE']
    const csvContent = [
      headers.join(','),
      ...base.map(item => 
        `${item.id},${item.cliente},${item.servico},${item.localidade}`
      )
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `base_dados_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Formulário Semanal de Serviços
          </h1>
          <p className="text-gray-600">
            Sistema de gestão e registro de serviços com exportação para Excel/Power BI
          </p>
        </header>

        <Tabs defaultValue="formulario" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="formulario">
              <FileSpreadsheet className="w-4 h-4 mr-2" />
              Formulário
            </TabsTrigger>
            <TabsTrigger value="registros">
              <Database className="w-4 h-4 mr-2" />
              Registros ({registros.length})
            </TabsTrigger>
            <TabsTrigger value="base">
              <Database className="w-4 h-4 mr-2" />
              BASE ({base.length})
            </TabsTrigger>
          </TabsList>

          {/* ABA FORMULÁRIO */}
          <TabsContent value="formulario">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Formulário Principal */}
              <Card>
                <CardHeader>
                  <CardTitle>Novo Registro Semanal</CardTitle>
                  <CardDescription>
                    Selecione o ID e os demais campos serão preenchidos automaticamente
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleGravar} className="space-y-4">
                    {/* Campo ID */}
                    <div className="space-y-2">
                      <Label htmlFor="id">ID *</Label>
                      <Select value={formData.id} onValueChange={handleIdChange} disabled={!formEnabled}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione ou busque um ID" />
                        </SelectTrigger>
                        <SelectContent>
                          {base.map(item => (
                            <SelectItem key={item.id} value={item.id}>
                              {item.id} - {item.cliente} - {item.servico}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Campo PERÍODO */}
                    <div className="space-y-2">
                      <Label htmlFor="periodo">PERÍODO *</Label>
                      <div className="flex gap-2">
                        <Select 
                          value={formData.periodo} 
                          onValueChange={(value) => setFormData({...formData, periodo: value})}
                          disabled={!formEnabled}
                        >
                          <SelectTrigger className="flex-1">
                            <SelectValue placeholder="Selecione o período" />
                          </SelectTrigger>
                          <SelectContent>
                            {periodos.map(periodo => (
                              <SelectItem key={periodo} value={periodo}>
                                {periodo}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button type="button" variant="outline" size="icon" disabled={!formEnabled}>
                              <Plus className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Adicionar Novo Período</DialogTitle>
                            </DialogHeader>
                            <div className="flex gap-2">
                              <Input
                                placeholder="Ex: JANEIRO/2026"
                                value={novoPeriodo}
                                onChange={(e) => setNovoPeriodo(e.target.value.toUpperCase())}
                              />
                              <Button onClick={adicionarPeriodo}>Adicionar</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>

                    {/* Campo CLIENTE */}
                    <div className="space-y-2">
                      <Label htmlFor="cliente">CLIENTE *</Label>
                      <div className="flex gap-2">
                        <Select 
                          value={formData.cliente} 
                          onValueChange={(value) => setFormData({...formData, cliente: value})}
                          disabled={!formEnabled}
                        >
                          <SelectTrigger className="flex-1">
                            <SelectValue placeholder="Preenchido automaticamente" />
                          </SelectTrigger>
                          <SelectContent>
                            {clientes.map(cliente => (
                              <SelectItem key={cliente} value={cliente}>
                                {cliente}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button type="button" variant="outline" size="icon" disabled={!formEnabled}>
                              <Plus className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Adicionar Novo Cliente</DialogTitle>
                            </DialogHeader>
                            <div className="flex gap-2">
                              <Input
                                placeholder="Nome do cliente"
                                value={novoCliente}
                                onChange={(e) => setNovoCliente(e.target.value.toUpperCase())}
                              />
                              <Button onClick={adicionarCliente}>Adicionar</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>

                    {/* Campo SERVIÇO */}
                    <div className="space-y-2">
                      <Label htmlFor="servico">SERVIÇO *</Label>
                      <div className="flex gap-2">
                        <Select 
                          value={formData.servico} 
                          onValueChange={(value) => setFormData({...formData, servico: value})}
                          disabled={!formEnabled}
                        >
                          <SelectTrigger className="flex-1">
                            <SelectValue placeholder="Preenchido automaticamente" />
                          </SelectTrigger>
                          <SelectContent>
                            {servicos.map(servico => (
                              <SelectItem key={servico} value={servico}>
                                {servico}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button type="button" variant="outline" size="icon" disabled={!formEnabled}>
                              <Plus className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Adicionar Novo Serviço</DialogTitle>
                            </DialogHeader>
                            <div className="flex gap-2">
                              <Input
                                placeholder="Nome do serviço"
                                value={novoServico}
                                onChange={(e) => setNovoServico(e.target.value.toUpperCase())}
                              />
                              <Button onClick={adicionarServico}>Adicionar</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>

                    {/* Campo LOCAL */}
                    <div className="space-y-2">
                      <Label htmlFor="local">LOCAL *</Label>
                      <div className="flex gap-2">
                        <Select 
                          value={formData.local} 
                          onValueChange={(value) => setFormData({...formData, local: value})}
                          disabled={!formEnabled}
                        >
                          <SelectTrigger className="flex-1">
                            <SelectValue placeholder="Preenchido automaticamente" />
                          </SelectTrigger>
                          <SelectContent>
                            {locais.map(local => (
                              <SelectItem key={local} value={local}>
                                {local}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button type="button" variant="outline" size="icon" disabled={!formEnabled}>
                              <Plus className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Adicionar Novo Local</DialogTitle>
                            </DialogHeader>
                            <div className="flex gap-2">
                              <Input
                                placeholder="Nome do local"
                                value={novoLocal}
                                onChange={(e) => setNovoLocal(e.target.value.toUpperCase())}
                              />
                              <Button onClick={adicionarLocal}>Adicionar</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>

                    {/* Botões condicionais baseados no estado */}
                    {formStatus === 'inicial' && (
                      <Button type="button" onClick={handleIniciar} className="w-full" size="lg">
                        Iniciar
                      </Button>
                    )}
                    
                    {formStatus === 'preenchendo' && (
                      <Button type="submit" className="w-full" size="lg">
                        Gravar
                      </Button>
                    )}
                    
                    {formStatus === 'gravado' && (
                      <div className="grid grid-cols-2 gap-4">
                        <Button type="button" onClick={handleIncluirNovo} className="w-full" size="lg">
                          <Plus className="w-4 h-4 mr-2" />
                          Incluir Novo
                        </Button>
                        <Button type="button" onClick={handleFinalizar} variant="outline" className="w-full" size="lg">
                          Finalizar
                        </Button>
                      </div>
                    )}
                  </form>
                </CardContent>
              </Card>

              {/* Preview dos dados selecionados */}
              <Card>
                <CardHeader>
                  <CardTitle>Preview do Registro</CardTitle>
                  <CardDescription>
                    Visualize os dados antes de adicionar
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium text-gray-500">ID</p>
                          <p className="text-lg font-semibold">{formData.id || '-'}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">PERÍODO</p>
                          <p className="text-lg font-semibold">{formData.periodo || '-'}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">CLIENTE</p>
                          <p className="text-lg font-semibold">{formData.cliente || '-'}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-500">SERVIÇO</p>
                          <p className="text-lg font-semibold">{formData.servico || '-'}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-sm font-medium text-gray-500">LOCAL</p>
                          <p className="text-lg font-semibold">{formData.local || '-'}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-blue-600 bg-blue-50 p-3 rounded">
                      <strong>Dica:</strong> Ao selecionar um ID, os campos CLIENTE, SERVIÇO e LOCAL serão preenchidos automaticamente com base na BASE de dados.
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ABA REGISTROS */}
          <TabsContent value="registros">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Registros Salvos</CardTitle>
                    <CardDescription>
                      Total de {registros.length} registro(s) salvo(s)
                    </CardDescription>
                  </div>
                  <Button onClick={exportarParaCSV} disabled={registros.length === 0}>
                    <Download className="w-4 h-4 mr-2" />
                    Exportar para CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {registros.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <FileSpreadsheet className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Nenhum registro salvo ainda.</p>
                    <p className="text-sm">Adicione registros na aba "Formulário".</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>ID</TableHead>
                          <TableHead>PERÍODO</TableHead>
                          <TableHead>CLIENTE</TableHead>
                          <TableHead>SERVIÇO</TableHead>
                          <TableHead>LOCAL</TableHead>
                          <TableHead>DATA/HORA</TableHead>
                          <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {registros.map((registro, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{registro.id}</TableCell>
                            <TableCell>{registro.periodo}</TableCell>
                            <TableCell>{registro.cliente}</TableCell>
                            <TableCell>{registro.servico}</TableCell>
                            <TableCell>{registro.local}</TableCell>
                            <TableCell>{registro.dataHora}</TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removerRegistro(index)}
                              >
                                <Trash2 className="h-4 w-4 text-red-500" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ABA BASE */}
          <TabsContent value="base">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>BASE de Dados</CardTitle>
                    <CardDescription>
                      Gerenciar a base de IDs e seus relacionamentos ({base.length} itens)
                    </CardDescription>
                  </div>
                  <Button onClick={exportarBaseParaCSV}>
                    <Download className="w-4 h-4 mr-2" />
                    Exportar BASE
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Formulário para adicionar novo item à BASE */}
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold mb-3">Adicionar Novo Item à BASE</h3>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                    <Input
                      placeholder="ID"
                      value={novoIdBase}
                      onChange={(e) => setNovoIdBase(e.target.value)}
                    />
                    <Input
                      placeholder="CLIENTE"
                      value={novoClienteBase}
                      onChange={(e) => setNovoClienteBase(e.target.value.toUpperCase())}
                    />
                    <Input
                      placeholder="SERVIÇO"
                      value={novoServicoBase}
                      onChange={(e) => setNovoServicoBase(e.target.value.toUpperCase())}
                    />
                    <Input
                      placeholder="LOCALIDADE"
                      value={novoLocalBase}
                      onChange={(e) => setNovoLocalBase(e.target.value.toUpperCase())}
                    />
                    <Button onClick={adicionarItemBase} className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Adicionar
                    </Button>
                  </div>
                </div>

                {/* Tabela da BASE */}
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>CLIENTE</TableHead>
                        <TableHead>SERVIÇO</TableHead>
                        <TableHead>LOCALIDADE</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {base.slice(0, 50).map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">{item.id}</TableCell>
                          <TableCell>{item.cliente}</TableCell>
                          <TableCell>{item.servico}</TableCell>
                          <TableCell>{item.localidade}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removerItemBase(item.id)}
                            >
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {base.length > 50 && (
                    <p className="text-sm text-gray-500 mt-4 text-center">
                      Mostrando 50 de {base.length} itens
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default App
