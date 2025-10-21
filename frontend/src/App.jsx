import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ShoppingCart, Phone, Mail, MapPin, Star, Clock, Utensils, Instagram, MessageCircle } from 'lucide-react'
import logo from './assets/logo.jpeg'
import './App.css'

function App() {
  const [marmitas, setMarmitas] = useState([])
  const [whatsappUrl, setWhatsappUrl] = useState(null)
  const [selectedMarmita, setSelectedMarmita] = useState(null)
  const [showPedidoForm, setShowPedidoForm] = useState(false)
  const [showContatoForm, setShowContatoForm] = useState(false)
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas')

  // Estados dos formulários
  const [pedidoForm, setPedidoForm] = useState({
    nome_cliente: '',
    telefone: '',
    endereco: '',
    quantidade: 1,
    observacoes: ''
  })

  const [contatoForm, setContatoForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    assunto: '',
    mensagem: ''
  })

  // Carregar marmitas da API
  useEffect(() => {
    fetchMarmitas()
  }, [])

  const fetchMarmitas = async () => {
    try {
      const response = await fetch('/api/marmitas')
      const data = await response.json()
      if (data.success) {
        setMarmitas(data.data)
      }
    } catch (error) {
      console.error('Erro ao carregar marmitas:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePedido = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/pedidos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...pedidoForm,
          marmita_id: selectedMarmita.id
        })
      })
      
      const data = await response.json()
      if (data.success) {
        // Mostrar mensagem de sucesso antes do redirecionamento
        alert("✅ Pedido registrado com sucesso!\n\nClique em 'OK' e depois no botão 'Abrir WhatsApp' para finalizar seu pedido.")
        // Armazenar a URL do WhatsApp para o botão de fallback
        setWhatsappUrl(data.whatsapp_url)
        // Fechar modal e limpar formulário
        setShowPedidoForm(false)
        setPedidoForm({
          nome_cliente: "",
          telefone: "",
          endereco: "",
          quantidade: 1,
          observacoes: ""
        })
      } else {
        alert("❌ Erro ao realizar pedido: " + data.message)
      }
    } catch (error) {
      alert("❌ Erro ao realizar pedido. Verifique sua conexão e tente novamente.")
    }
  }

  const handleOpenWhatsapp = () => {
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank')
      setWhatsappUrl(null) // Limpar a URL após abrir
    }
  }

  const handleContato = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/mensagens', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contatoForm)
      })
      
      const data = await response.json()
      if (data.success) {
        alert('Mensagem enviada com sucesso! Retornaremos o contato em breve.')
        setShowContatoForm(false)
        setContatoForm({
          nome: '',
          email: '',
          telefone: '',
          assunto: '',
          mensagem: ''
        })
      } else {
        alert('Erro ao enviar mensagem: ' + data.message)
      }
    } catch (error) {
      alert('Erro ao enviar mensagem. Tente novamente.')
    }
  }

  const categorias = ['Todas', ...new Set(marmitas.map(m => m.categoria))]
  const marmitasFiltradas = categoriaFiltro === 'Todas' 
    ? marmitas 
    : marmitas.filter(m => m.categoria === categoriaFiltro)

    const [loading, setLoading] = useState(true);
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-lg">Carregando marmitas...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img src={logo} alt="Platô Fit Meal Prep" className="h-16 w-16 rounded-full" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Platô Fit</h1>
                <p className="text-orange-600 font-semibold">Meal Prep</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#marmitas" className="text-gray-700 hover:text-orange-600 transition-colors">Marmitas</a>
              <a href="#sobre" className="text-gray-700 hover:text-orange-600 transition-colors">Sobre</a>
              <Button 
                onClick={() => setShowContatoForm(true)}
                variant="outline"
                className="border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contato
              </Button>
              <Button 
                onClick={() => window.open("https://www.instagram.com/platofit.ofc?igsh=MWVpZGRzajNiM2pncA%3D%3D&utm_source=qr", "_blank")}
                variant="outline"
                className="border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white"
              >
                <Instagram className="w-4 h-4 mr-2" />
                Instagram
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {whatsappUrl && (
        <div className="whatsapp-fallback-container">
          <button onClick={handleOpenWhatsapp} className="whatsapp-fallback-button">
            Abrir WhatsApp para Finalizar Pedido
          </button>
        </div>
      )}

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-600 to-orange-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Marmitas Fitness Saudáveis</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Refeições balanceadas, nutritivas e deliciosas preparadas especialmente para seus objetivos fitness.
            Praticidade sem abrir mão da qualidade!
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Entrega Rápida
            </div>
            <div className="flex items-center">
              <Utensils className="w-5 h-5 mr-2" />
              Ingredientes Frescos
            </div>
            <div className="flex items-center">
              <Star className="w-5 h-5 mr-2" />
              Qualidade Premium
            </div>
            <div className="flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Pedidos via WhatsApp
            </div>
          </div>
        </div>
      </section>

      {/* Filtros */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categorias.map(categoria => (
              <Button
                key={categoria}
                onClick={() => setCategoriaFiltro(categoria)}
                variant={categoriaFiltro === categoria ? "default" : "outline"}
                className={categoriaFiltro === categoria 
                  ? "bg-orange-600 hover:bg-orange-700" 
                  : "border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
                }
              >
                {categoria}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Marmitas */}
      <section id="marmitas" className="py-12">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">Nossas Marmitas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {marmitasFiltradas.map(marmita => (
              <Card key={marmita.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                      {marmita.categoria}
                    </Badge>
                    <span className="text-2xl font-bold text-orange-600">
                      R$ {marmita.preco.toFixed(2)}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{marmita.nome}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-gray-600 line-clamp-3">
                    {marmita.descricao}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Button 
                    onClick={() => {
                      setSelectedMarmita(marmita)
                      setShowPedidoForm(true)
                    }}
                    className="w-full bg-orange-600 hover:bg-orange-700"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Pedir Agora
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-8 text-gray-900">Sobre a Platô Fit</h3>
            <p className="text-lg text-gray-700 mb-6">
              Somos especializados em meal prep fitness, oferecendo refeições balanceadas e nutritivas 
              para quem busca praticidade sem abrir mão da qualidade. Nossos pratos são preparados 
              com ingredientes frescos e selecionados, seguindo rigorosos padrões de higiene e qualidade.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="bg-orange-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Utensils className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-semibold mb-2">Ingredientes Premium</h4>
                <p className="text-gray-600">Selecionamos apenas os melhores ingredientes para suas refeições</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-semibold mb-2">Entrega Rápida</h4>
                <p className="text-gray-600">Suas marmitas chegam fresquinhas e no horário combinado</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-semibold mb-2">Pedidos via WhatsApp</h4>
                <p className="text-gray-600">Finalize seu pedido diretamente pelo WhatsApp de forma prática</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img src={logo} alt="Platô Fit" className="h-12 w-12 rounded-full" />
                <div>
                  <h4 className="text-xl font-bold">Platô Fit</h4>
                  <p className="text-orange-400">Meal Prep</p>
                </div>
              </div>
              <p className="text-gray-400">
                Refeições saudáveis e balanceadas para seu estilo de vida fitness.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  (11) 94061-9777
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  contato@platofit.com.br
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  São Paulo, SP
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Redes Sociais</h4>
              <div className="space-y-2">
                <a 
                  href="https://www.instagram.com/platofit.ofc?igsh=MWVpZGRzajNiM2pncA%3D%3D&utm_source=qr" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-400 hover:text-pink-400 transition-colors"
                >
                  <Instagram className="w-4 h-4 mr-2" />
                  @platofit.ofc
                </a>
                <a 
                  href="https://wa.me/5511940619777" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-400 hover:text-green-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Horário de Funcionamento</h4>
              <div className="space-y-1 text-gray-400">
                <p>Segunda a Sexta: 8h às 18h</p>
                <p>Sábado: 8h às 14h</p>
                <p>Domingo: Fechado</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Platô Fit Meal Prep. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Modal de Pedido - Melhorado */}
      {showPedidoForm && selectedMarmita && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-t-2xl">
              <h3 className="text-2xl font-bold flex items-center">
                <ShoppingCart className="w-6 h-6 mr-3" />
                Fazer Pedido
              </h3>
              <p className="text-orange-100 mt-1">Finalize via WhatsApp</p>
            </div>
            
            <div className="p-6">
              <div className="mb-6 p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border border-orange-200">
                <h4 className="font-bold text-orange-800 text-lg">{selectedMarmita.nome}</h4>
                <p className="text-orange-600 text-xl font-semibold">R$ {selectedMarmita.preco.toFixed(2)}</p>
                <p className="text-orange-700 text-sm mt-1">{selectedMarmita.categoria}</p>
              </div>
              
              <form onSubmit={handlePedido} className="space-y-5">
                <div>
                  <Label htmlFor="nome_cliente" className="text-gray-700 font-medium">Nome Completo</Label>
                  <Input
                    id="nome_cliente"
                    value={pedidoForm.nome_cliente}
                    onChange={(e) => setPedidoForm({...pedidoForm, nome_cliente: e.target.value})}
                    className="mt-1 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="Seu nome completo"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="telefone" className="text-gray-700 font-medium">Telefone</Label>
                  <Input
                    id="telefone"
                    value={pedidoForm.telefone}
                    onChange={(e) => setPedidoForm({...pedidoForm, telefone: e.target.value})}
                    className="mt-1 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="(11) 99999-9999"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="endereco" className="text-gray-700 font-medium">Endereço Completo</Label>
                  <Textarea
                    id="endereco"
                    value={pedidoForm.endereco}
                    onChange={(e) => setPedidoForm({...pedidoForm, endereco: e.target.value})}
                    className="mt-1 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="Rua, número, bairro, cidade, CEP..."
                    rows={3}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="quantidade" className="text-gray-700 font-medium">Quantidade</Label>
                  <Input
                    id="quantidade"
                    type="number"
                    min="1"
                    value={pedidoForm.quantidade}
                    onChange={(e) => setPedidoForm({...pedidoForm, quantidade: parseInt(e.target.value)})}
                    className="mt-1 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="observacoes" className="text-gray-700 font-medium">Observações (opcional)</Label>
                  <Textarea
                    id="observacoes"
                    value={pedidoForm.observacoes}
                    onChange={(e) => setPedidoForm({...pedidoForm, observacoes: e.target.value})}
                    className="mt-1 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="Alguma observação especial sobre seu pedido..."
                    rows={2}
                  />
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6">
                  <div className="flex items-center text-green-800">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    <span className="font-medium">Finalização via WhatsApp</span>
                  </div>
                  <p className="text-green-700 text-sm mt-1">
                    Após confirmar, você será redirecionado para o WhatsApp para finalizar seu pedido.
                  </p>
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <Button 
                    type="submit" 
                    className="flex-1 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold py-3 rounded-xl shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Enviar para WhatsApp
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowPedidoForm(false)}
                    className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-xl"
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Contato - Melhorado */}
      {showContatoForm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-t-2xl">
              <h3 className="text-2xl font-bold flex items-center">
                <Mail className="w-6 h-6 mr-3" />
                Entre em Contato
              </h3>
              <p className="text-blue-100 mt-1">Envie sua mensagem</p>
            </div>
            
            <div className="p-6">
              <form onSubmit={handleContato} className="space-y-5">
                <div>
                  <Label htmlFor="nome" className="text-gray-700 font-medium">Nome Completo</Label>
                  <Input
                    id="nome"
                    value={contatoForm.nome}
                    onChange={(e) => setContatoForm({...contatoForm, nome: e.target.value})}
                    className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder="Seu nome completo"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-gray-700 font-medium">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    value={contatoForm.email}
                    onChange={(e) => setContatoForm({...contatoForm, email: e.target.value})}
                    className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder="seu@email.com"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="telefone_contato" className="text-gray-700 font-medium">Telefone (opcional)</Label>
                  <Input
                    id="telefone_contato"
                    value={contatoForm.telefone}
                    onChange={(e) => setContatoForm({...contatoForm, telefone: e.target.value})}
                    className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder="(11) 99999-9999"
                  />
                </div>
                <div>
                  <Label htmlFor="assunto" className="text-gray-700 font-medium">Assunto</Label>
                  <Input
                    id="assunto"
                    value={contatoForm.assunto}
                    onChange={(e) => setContatoForm({...contatoForm, assunto: e.target.value})}
                    className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder="Assunto da sua mensagem"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="mensagem" className="text-gray-700 font-medium">Mensagem</Label>
                  <Textarea
                    id="mensagem"
                    value={contatoForm.mensagem}
                    onChange={(e) => setContatoForm({...contatoForm, mensagem: e.target.value})}
                    className="mt-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder="Escreva sua mensagem aqui..."
                    rows={4}
                    required
                  />
                </div>
                <div className="flex space-x-3 pt-4">
                  <Button 
                    type="submit" 
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-xl shadow-lg"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Enviar Mensagem
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowContatoForm(false)}
                    className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-xl"
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

