"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Music, Users, Calendar, Settings, Home, Plus, Edit, Trash2, X, Info, Play, Pause, Volume2, Mic, Guitar, Drum, Piano, Radio, Clock, MapPin, Star, TrendingUp, Award, Share2, Download, Upload, Search, Filter } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"

export default function MasterblackApp() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterGenre, setFilterGenre] = useState("all")
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSong, setCurrentSong] = useState(null)
  const [volume, setVolume] = useState(75)
  const [showPlayer, setShowPlayer] = useState(false)
  
  const [bandProfile, setBandProfile] = useState({
    name: "Masterblack",
    genre: "Rock/Pop",
    formedYear: "2020",
    description: "Band rock modern dengan sentuhan pop yang memadukan harmoni vokal yang kuat dengan instrumentasi yang dinamis.",
    achievements: ["Best New Band 2021", "Top 10 Indie Charts", "100K+ Streams"],
    socialMedia: {
      instagram: "@masterblackband",
      youtube: "Masterblack Official",
      spotify: "Masterblack"
    }
  })
  const [members, setMembers] = useState([
    { id: 1, name: "Budi", role: "Vocal", instrument: "Mic", email: "budi@masterblack.com", phone: "0812-3456-7890" },
    { id: 2, name: "Andi", role: "Guitar", instrument: "Gitar", email: "andi@masterblack.com", phone: "0813-4567-8901" },
    { id: 3, name: "Candra", role: "Bass", instrument: "Bass", email: "candra@masterblack.com", phone: "0814-5678-9012" },
    { id: 4, name: "Dodi", role: "Drum", instrument: "Drum", email: "dodi@masterblack.com", phone: "0815-6789-0123" },
  ])
  const [isMemberDialogOpen, setIsMemberDialogOpen] = useState(false)
  const [editingMember, setEditingMember] = useState(null)
  const [newMember, setNewMember] = useState({
    name: "",
    role: "",
    instrument: "",
    email: "",
    phone: ""
  })

  const [songs, setSongs] = useState([
    { id: 1, title: "Anugerah Terindah", duration: "4:32", key: "G", tempo: 120, genre: "Pop", lyrics: "" },
    { id: 2, title: "Seperti Yang Kau Minta", duration: "3:45", key: "C", tempo: 110, genre: "Rock", lyrics: "" },
    { id: 3, title: "Kembali Padaku", duration: "5:12", key: "D", tempo: 100, genre: "Ballad", lyrics: "" },
  ])
  const [isSongDialogOpen, setIsSongDialogOpen] = useState(false)
  const [editingSong, setEditingSong] = useState(null)
  const [newSong, setNewSong] = useState({
    title: "",
    duration: "",
    key: "",
    tempo: "",
    genre: "",
    lyrics: ""
  })
  const [selectedSong, setSelectedSong] = useState(null)
  const [isSongDetailOpen, setIsSongDetailOpen] = useState(false)

  const [events, setEvents] = useState([
    { id: 1, title: "Latihan Rutin", date: "2024-01-15", time: "19:00", location: "Studio A", type: "practice", notes: "Persiapan untuk gig bulan depan" },
    { id: 2, title: "Gig di Cafe", date: "2024-01-20", time: "20:00", location: "Cafe Musik", type: "performance", notes: "Setlist 45 menit" },
  ])
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    type: "practice",
    notes: ""
  })

  // Member management functions
  const handleAddMember = () => {
    if (editingMember) {
      // Update existing member
      setMembers(members.map(m => m.id === editingMember.id ? { ...editingMember } : m))
      setEditingMember(null)
    } else {
      // Add new member
      const memberToAdd = {
        ...newMember,
        id: members.length + 1
      }
      setMembers([...members, memberToAdd])
      setNewMember({
        name: "",
        role: "",
        instrument: "",
        email: "",
        phone: ""
      })
    }
    setIsMemberDialogOpen(false)
  }

  const handleEditMember = (member) => {
    setEditingMember(member)
    setIsMemberDialogOpen(true)
  }

  const handleDeleteMember = (id) => {
    setMembers(members.filter(m => m.id !== id))
  }

  const openAddMemberDialog = () => {
    setEditingMember(null)
    setNewMember({
      name: "",
      role: "",
      instrument: "",
      email: "",
      phone: ""
    })
    setIsMemberDialogOpen(true)
  }

  // Song management functions
  const handleAddSong = () => {
    if (editingSong) {
      // Update existing song
      setSongs(songs.map(s => s.id === editingSong.id ? { ...editingSong } : s))
      setEditingSong(null)
    } else {
      // Add new song
      const songToAdd = {
        ...newSong,
        id: songs.length + 1
      }
      setSongs([...songs, songToAdd])
      setNewSong({
        title: "",
        duration: "",
        key: "",
        tempo: "",
        genre: "",
        lyrics: ""
      })
    }
    setIsSongDialogOpen(false)
  }

  const handleEditSong = (song) => {
    setEditingSong(song)
    setIsSongDialogOpen(true)
  }

  const handleDeleteSong = (id) => {
    setSongs(songs.filter(s => s.id !== id))
  }

  const openAddSongDialog = () => {
    setEditingSong(null)
    setNewSong({
      title: "",
      duration: "",
      key: "",
      tempo: "",
      genre: "",
      lyrics: ""
    })
    setIsSongDialogOpen(true)
  }

  const handleViewSongDetails = (song) => {
    setSelectedSong(song)
    setIsSongDetailOpen(true)
  }

  // Event management functions
  const handleAddEvent = () => {
    if (editingEvent) {
      // Update existing event
      setEvents(events.map(e => e.id === editingEvent.id ? { ...editingEvent } : e))
      setEditingEvent(null)
    } else {
      // Add new event
      const eventToAdd = {
        ...newEvent,
        id: events.length + 1
      }
      setEvents([...events, eventToAdd])
      setNewEvent({
        title: "",
        date: "",
        time: "",
        location: "",
        type: "practice",
        notes: ""
      })
    }
    setIsEventDialogOpen(false)
  }

  const handleEditEvent = (event) => {
    setEditingEvent(event)
    setIsEventDialogOpen(true)
  }

  const handleDeleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id))
  }

  const openAddEventDialog = () => {
    setEditingEvent(null)
    setNewEvent({
      title: "",
      date: "",
      time: "",
      location: "",
      type: "practice",
      notes: ""
    })
    setIsEventDialogOpen(true)
  }

  // Additional functions
  const handlePlaySong = (song) => {
    if (currentSong?.id === song.id && isPlaying) {
      setIsPlaying(false)
    } else {
      setCurrentSong(song)
      setIsPlaying(true)
      setShowPlayer(true)
    }
  }

  const handleSearch = (term) => {
    setSearchTerm(term)
  }

  const getInstrumentIcon = (instrument) => {
    switch (instrument.toLowerCase()) {
      case 'mic': return <Mic className="h-4 w-4" />
      case 'gitar': return <Guitar className="h-4 w-4" />
      case 'guitar': return <Guitar className="h-4 w-4" />
      case 'bass': return <Guitar className="h-4 w-4" />
      case 'drum': return <Drum className="h-4 w-4" />
      case 'keyboard': return <Piano className="h-4 w-4" />
      default: return <Music className="h-4 w-4" />
    }
  }

  const filteredSongs = songs.filter(song => {
    const matchesSearch = song.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterGenre === "all" || song.genre === filterGenre
    return matchesSearch && matchesFilter
  })

  const upcomingEvents = events.filter(event => new Date(event.date) >= new Date()).length

  const totalPracticeHours = events
    .filter(e => e.type === "practice")
    .reduce((acc, event) => acc + 2, 0) // Assuming 2 hours per practice

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-black/80 backdrop-blur-sm border-b border-gray-800">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center font-bold animate-pulse">
              M
            </div>
            <div>
              <h1 className="text-xl font-bold">{bandProfile.name}</h1>
              <p className="text-xs text-gray-400">{bandProfile.genre} • Since {bandProfile.formedYear}</p>
            </div>
          </div>
          
          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex items-center gap-2 bg-gray-800 rounded-lg px-3 py-2">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="Cari lagu..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="bg-transparent border-none text-white placeholder-gray-400 focus:outline-none w-48"
            />
          </div>
          
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-gray-900 border-gray-800">
              <SheetHeader>
                <SheetTitle className="text-white">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 space-y-4">
                <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                  <Home className="mr-2 h-4 w-4" />
                  Dashboard
                </Button>
                <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                  <Users className="mr-2 h-4 w-4" />
                  Anggota
                </Button>
                <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                  <Music className="mr-2 h-4 w-4" />
                  Lagu
                </Button>
                <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                  <Calendar className="mr-2 h-4 w-4" />
                  Jadwal
                </Button>
                <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                  <Info className="mr-2 h-4 w-4" />
                  Profil
                </Button>
                <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                  <Settings className="mr-2 h-4 w-4" />
                  Pengaturan
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Music Player */}
      {showPlayer && currentSong && (
        <div className="fixed bottom-20 left-0 right-0 bg-gray-900 border-t border-gray-800 p-4 z-20 animate-in slide-in-from-bottom">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handlePlaySong(currentSong)}
              className="text-purple-400 hover:text-purple-300"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </Button>
            <div className="flex-1">
              <p className="font-medium text-sm">{currentSong.title}</p>
              <p className="text-xs text-gray-400">{currentSong.key} • {currentSong.tempo} BPM</p>
            </div>
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-gray-400" />
              <Progress value={volume} className="w-20 h-2" />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowPlayer(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="p-4 pb-20">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-gray-800 mb-6">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-purple-600">
              <Home className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="members" className="data-[state=active]:bg-purple-600">
              <Users className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="songs" className="data-[state=active]:bg-purple-600">
              <Music className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="schedule" className="data-[state=active]:bg-purple-600">
              <Calendar className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="profile" className="data-[state=active]:bg-purple-600">
              <Info className="h-4 w-4" />
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-gray-400">Total Anggota</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{members.length}</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-gray-400">Total Lagu</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{songs.length}</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-gray-400">Event Mendatang</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{events.length}</div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activities */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Radio className="h-5 w-5 text-purple-400" />
                  Aktivitas Terkini
                </CardTitle>
                <CardDescription>Update terbaru dari band {bandProfile.name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>B</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm"><span className="font-medium">Budi</span> menambahkan lagu baru</p>
                    <p className="text-xs text-gray-400">2 jam yang lalu</p>
                  </div>
                  <Badge variant="secondary" className="bg-purple-600/20 text-purple-300">
                    <Music className="h-3 w-3 mr-1" />
                    Lagu
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm"><span className="font-medium">Andi</span> mengupdate jadwal latihan</p>
                    <p className="text-xs text-gray-400">5 jam yang lalu</p>
                  </div>
                  <Badge variant="secondary" className="bg-green-600/20 text-green-300">
                    <Calendar className="h-3 w-3 mr-1" />
                    Jadwal
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>C</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm"><span className="font-medium">Candra</span> upload recording session</p>
                    <p className="text-xs text-gray-400">1 hari yang lalu</p>
                  </div>
                  <Badge variant="secondary" className="bg-blue-600/20 text-blue-300">
                    <Upload className="h-3 w-3 mr-1" />
                    Upload
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events Preview */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-orange-400" />
                  Event Mendatang
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {events.slice(0, 2).map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-2 bg-gray-700/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${event.type === 'practice' ? 'bg-green-500' : 'bg-purple-500'}`}></div>
                        <div>
                          <p className="text-sm font-medium">{event.title}</p>
                          <p className="text-xs text-gray-400">{event.date} • {event.time}</p>
                        </div>
                      </div>
                      <MapPin className="h-4 w-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Members Tab */}
          <TabsContent value="members" className="space-y-4">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-400" />
                Anggota Band
              </h2>
              <Button size="sm" className="bg-purple-600 hover:bg-purple-700" onClick={openAddMemberDialog}>
                <Plus className="h-4 w-4 mr-2" />
                Tambah Anggota
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {members.map((member) => (
                <Card key={member.id} className="bg-gray-800 border-gray-700 hover:border-purple-600/50 transition-all duration-200 group">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <Avatar className="h-12 w-12 ring-2 ring-purple-600/20 group-hover:ring-purple-600/40 transition-all">
                            <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white font-bold">
                              {member.name[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-1 -right-1 bg-purple-600 rounded-full p-1">
                            {getInstrumentIcon(member.instrument)}
                          </div>
                        </div>
                        <div>
                          <h3 className="font-semibold text-white group-hover:text-purple-300 transition-colors">
                            {member.name}
                          </h3>
                          <p className="text-sm text-gray-400">{member.role}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="secondary" className="bg-gray-700 text-xs">
                              {member.instrument}
                            </Badge>
                            <div className="flex gap-1">
                              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                              <span className="text-xs text-green-400">Online</span>
                            </div>
                          </div>
                          <div className="mt-2 text-xs text-gray-500 space-y-1">
                            <p className="flex items-center gap-1">
                              <span className="text-gray-600">📧</span> {member.email}
                            </p>
                            <p className="flex items-center gap-1">
                              <span className="text-gray-600">📱</span> {member.phone}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEditMember(member)} className="hover:bg-purple-600/20">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteMember(member.id)} className="hover:bg-red-600/20">
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Add/Edit Member Dialog */}
            <Dialog open={isMemberDialogOpen} onOpenChange={setIsMemberDialogOpen}>
              <DialogContent className="bg-gray-800 border-gray-700 text-white">
                <DialogHeader>
                  <DialogTitle>{editingMember ? "Edit Anggota" : "Tambah Anggota Baru"}</DialogTitle>
                  <DialogDescription>
                    {editingMember ? "Edit informasi anggota band" : "Tambah anggota baru ke band Masterblack"}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">Nama</Label>
                    <Input
                      id="name"
                      value={editingMember ? editingMember.name : newMember.name}
                      onChange={(e) => editingMember 
                        ? setEditingMember({...editingMember, name: e.target.value})
                        : setNewMember({...newMember, name: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="role" className="text-right">Peran</Label>
                    <Select 
                      value={editingMember ? editingMember.role : newMember.role}
                      onValueChange={(value) => editingMember 
                        ? setEditingMember({...editingMember, role: value})
                        : setNewMember({...newMember, role: value})
                      }
                    >
                      <SelectTrigger className="col-span-3 bg-gray-700 border-gray-600">
                        <SelectValue placeholder="Pilih peran" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Vocal">Vocal</SelectItem>
                        <SelectItem value="Guitar">Guitar</SelectItem>
                        <SelectItem value="Bass">Bass</SelectItem>
                        <SelectItem value="Drum">Drum</SelectItem>
                        <SelectItem value="Keyboard">Keyboard</SelectItem>
                        <SelectItem value="Violin">Violin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="instrument" className="text-right">Instrumen</Label>
                    <Input
                      id="instrument"
                      value={editingMember ? editingMember.instrument : newMember.instrument}
                      onChange={(e) => editingMember 
                        ? setEditingMember({...editingMember, instrument: e.target.value})
                        : setNewMember({...newMember, instrument: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="email" className="text-right">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={editingMember ? editingMember.email : newMember.email}
                      onChange={(e) => editingMember 
                        ? setEditingMember({...editingMember, email: e.target.value})
                        : setNewMember({...newMember, email: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="phone" className="text-right">Telepon</Label>
                    <Input
                      id="phone"
                      value={editingMember ? editingMember.phone : newMember.phone}
                      onChange={(e) => editingMember 
                        ? setEditingMember({...editingMember, phone: e.target.value})
                        : setNewMember({...newMember, phone: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsMemberDialogOpen(false)}>
                    Batal
                  </Button>
                  <Button onClick={handleAddMember} className="bg-purple-600 hover:bg-purple-700">
                    {editingMember ? "Update" : "Tambah"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* Songs Tab */}
          <TabsContent value="songs" className="space-y-4">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Music className="h-5 w-5 text-blue-400" />
                Daftar Lagu
              </h2>
              <div className="flex gap-2">
                <Select value={filterGenre} onValueChange={setFilterGenre}>
                  <SelectTrigger className="w-32 bg-gray-800 border-gray-600">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua</SelectItem>
                    <SelectItem value="Pop">Pop</SelectItem>
                    <SelectItem value="Rock">Rock</SelectItem>
                    <SelectItem value="Ballad">Ballad</SelectItem>
                    <SelectItem value="Jazz">Jazz</SelectItem>
                  </SelectContent>
                </Select>
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700" onClick={openAddSongDialog}>
                  <Plus className="h-4 w-4 mr-2" />
                  Tambah Lagu
                </Button>
              </div>
            </div>
            
            <div className="space-y-3">
              {filteredSongs.map((song) => (
                <Card key={song.id} className="bg-gray-800 border-gray-700 hover:border-blue-600/50 transition-all duration-200 group">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handlePlaySong(song)}
                            className="text-blue-400 hover:text-blue-300 hover:bg-blue-600/20"
                          >
                            {currentSong?.id === song.id && isPlaying ? 
                              <Pause className="h-5 w-5" /> : 
                              <Play className="h-5 w-5" />
                            }
                          </Button>
                          <div>
                            <h3 className="font-semibold text-white group-hover:text-blue-300 transition-colors">
                              {song.title}
                            </h3>
                            <div className="flex gap-4 mt-1 text-sm text-gray-400">
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {song.duration}
                              </span>
                              <span className="flex items-center gap-1">
                                <Music className="h-3 w-3" />
                                Key: {song.key}
                              </span>
                              <span className="flex items-center gap-1">
                                <TrendingUp className="h-3 w-3" />
                                {song.tempo} BPM
                              </span>
                              <Badge variant="secondary" className="bg-blue-600/20 text-blue-300">
                                {song.genre}
                              </Badge>
                            </div>
                            {song.lyrics && (
                              <div className="mt-2 text-xs text-gray-500">
                                <p className="truncate">{song.lyrics.substring(0, 100)}...</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleViewSongDetails(song)} className="hover:bg-blue-600/20">
                          <Music className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleEditSong(song)} className="hover:bg-blue-600/20">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteSong(song.id)} className="hover:bg-red-600/20">
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Add/Edit Song Dialog */}
            <Dialog open={isSongDialogOpen} onOpenChange={setIsSongDialogOpen}>
              <DialogContent className="bg-gray-800 border-gray-700 text-white max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingSong ? "Edit Lagu" : "Tambah Lagu Baru"}</DialogTitle>
                  <DialogDescription>
                    {editingSong ? "Edit informasi lagu" : "Tambah lagu baru ke repertoar Masterblack"}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="title" className="text-right">Judul</Label>
                    <Input
                      id="title"
                      value={editingSong ? editingSong.title : newSong.title}
                      onChange={(e) => editingSong 
                        ? setEditingSong({...editingSong, title: e.target.value})
                        : setNewSong({...newSong, title: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="duration" className="text-right">Durasi</Label>
                    <Input
                      id="duration"
                      placeholder="4:32"
                      value={editingSong ? editingSong.duration : newSong.duration}
                      onChange={(e) => editingSong 
                        ? setEditingSong({...editingSong, duration: e.target.value})
                        : setNewSong({...newSong, duration: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="key" className="text-right">Key</Label>
                    <Select 
                      value={editingSong ? editingSong.key : newSong.key}
                      onValueChange={(value) => editingSong 
                        ? setEditingSong({...editingSong, key: value})
                        : setNewSong({...newSong, key: value})
                      }
                    >
                      <SelectTrigger className="col-span-3 bg-gray-700 border-gray-600">
                        <SelectValue placeholder="Pilih key" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="C">C</SelectItem>
                        <SelectItem value="C#">C#</SelectItem>
                        <SelectItem value="D">D</SelectItem>
                        <SelectItem value="D#">D#</SelectItem>
                        <SelectItem value="E">E</SelectItem>
                        <SelectItem value="F">F</SelectItem>
                        <SelectItem value="F#">F#</SelectItem>
                        <SelectItem value="G">G</SelectItem>
                        <SelectItem value="G#">G#</SelectItem>
                        <SelectItem value="A">A</SelectItem>
                        <SelectItem value="A#">A#</SelectItem>
                        <SelectItem value="B">B</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="tempo" className="text-right">Tempo</Label>
                    <Input
                      id="tempo"
                      type="number"
                      placeholder="120"
                      value={editingSong ? editingSong.tempo : newSong.tempo}
                      onChange={(e) => editingSong 
                        ? setEditingSong({...editingSong, tempo: parseInt(e.target.value) || 0})
                        : setNewSong({...newSong, tempo: parseInt(e.target.value) || 0})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="genre" className="text-right">Genre</Label>
                    <Select 
                      value={editingSong ? editingSong.genre : newSong.genre}
                      onValueChange={(value) => editingSong 
                        ? setEditingSong({...editingSong, genre: value})
                        : setNewSong({...newSong, genre: value})
                      }
                    >
                      <SelectTrigger className="col-span-3 bg-gray-700 border-gray-600">
                        <SelectValue placeholder="Pilih genre" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pop">Pop</SelectItem>
                        <SelectItem value="Rock">Rock</SelectItem>
                        <SelectItem value="Ballad">Ballad</SelectItem>
                        <SelectItem value="Jazz">Jazz</SelectItem>
                        <SelectItem value="Blues">Blues</SelectItem>
                        <SelectItem value="Funk">Funk</SelectItem>
                        <SelectItem value="Reggae">Reggae</SelectItem>
                        <SelectItem value="Dangdut">Dangdut</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="lyrics" className="text-right">Lirik</Label>
                    <textarea
                      id="lyrics"
                      value={editingSong ? editingSong.lyrics : newSong.lyrics}
                      onChange={(e) => editingSong 
                        ? setEditingSong({...editingSong, lyrics: e.target.value})
                        : setNewSong({...newSong, lyrics: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600 text-white p-2 rounded-md min-h-[100px] resize-none"
                      placeholder="Masukkan lirik lagu..."
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsSongDialogOpen(false)}>
                    Batal
                  </Button>
                  <Button onClick={handleAddSong} className="bg-purple-600 hover:bg-purple-700">
                    {editingSong ? "Update" : "Tambah"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            {/* Song Details Dialog */}
            <Dialog open={isSongDetailOpen} onOpenChange={setIsSongDetailOpen}>
              <DialogContent className="bg-gray-800 border-gray-700 text-white max-h-[80vh] overflow-y-auto max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Detail Lagu</DialogTitle>
                  <DialogDescription>
                    Informasi lengkap dan notasi lagu
                  </DialogDescription>
                </DialogHeader>
                {selectedSong && (
                  <div className="space-y-6">
                    {/* Song Info */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-semibold text-lg">{selectedSong.title}</h3>
                        <div className="flex gap-4 mt-2 text-sm text-gray-400">
                          <span>Key: {selectedSong.key}</span>
                          <span>Tempo: {selectedSong.tempo} BPM</span>
                        </div>
                        <Badge variant="secondary" className="mt-2 bg-gray-700">
                          {selectedSong.genre}
                        </Badge>
                      </div>
                      <div className="text-right text-sm text-gray-400">
                        <p>Durasi: {selectedSong.duration}</p>
                      </div>
                    </div>

                    {/* Chord/Lyrics Section */}
                    <div>
                      <h4 className="font-semibold mb-3">Lirik & Chord</h4>
                      <div className="bg-gray-900 p-4 rounded-lg font-mono text-sm">
                        {selectedSong.lyrics ? (
                          <div className="whitespace-pre-wrap">
                            {selectedSong.lyrics}
                          </div>
                        ) : (
                          <div className="text-gray-500">
                            <p>Belum ada lirik dan chord untuk lagu ini.</p>
                            <p className="mt-2">Contoh format:</p>
                            <div className="mt-2 text-gray-400">
                              <p>[G]Anugerah terindah [C]dalam hidupku</p>
                              <p>[D]Kau berikan dengan [G]caramu</p>
                              <p>[Em]Sungguh ku tak [Bm]mampu mem[C]balasnya</p>
                              <p>[D]Cukuplah kau [G]saja</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quick Chord Reference */}
                    <div>
                      <h4 className="font-semibold mb-3">Chord Dasar Key {selectedSong.key}</h4>
                      <div className="grid grid-cols-4 gap-2 text-xs">
                        <div className="bg-gray-900 p-2 rounded text-center">
                          <div className="font-bold">{selectedSong.key}</div>
                          <div className="text-gray-400">I</div>
                        </div>
                        <div className="bg-gray-900 p-2 rounded text-center">
                          <div className="font-bold">
                            {selectedSong.key === 'C' ? 'Dm' : 
                             selectedSong.key === 'G' ? 'Am' :
                             selectedSong.key === 'D' ? 'Em' :
                             selectedSong.key === 'A' ? 'Bm' :
                             selectedSong.key === 'E' ? 'F#m' :
                             selectedSong.key === 'B' ? 'C#m' :
                             selectedSong.key === 'F' ? 'Gm' : 'ii'}
                          </div>
                          <div className="text-gray-400">ii</div>
                        </div>
                        <div className="bg-gray-900 p-2 rounded text-center">
                          <div className="font-bold">
                            {selectedSong.key === 'C' ? 'Em' : 
                             selectedSong.key === 'G' ? 'Bm' :
                             selectedSong.key === 'D' ? 'F#m' :
                             selectedSong.key === 'A' ? 'C#m' :
                             selectedSong.key === 'E' ? 'G#m' :
                             selectedSong.key === 'B' ? 'D#m' :
                             selectedSong.key === 'F' ? 'Am' : 'iii'}
                          </div>
                          <div className="text-gray-400">iii</div>
                        </div>
                        <div className="bg-gray-900 p-2 rounded text-center">
                          <div className="font-bold">
                            {selectedSong.key === 'C' ? 'F' : 
                             selectedSong.key === 'G' ? 'C' :
                             selectedSong.key === 'D' ? 'G' :
                             selectedSong.key === 'A' ? 'D' :
                             selectedSong.key === 'E' ? 'A' :
                             selectedSong.key === 'B' ? 'E' :
                             selectedSong.key === 'F' ? 'Bb' : 'IV'}
                          </div>
                          <div className="text-gray-400">IV</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsSongDetailOpen(false)}>
                    Tutup
                  </Button>
                  <Button onClick={() => {
                    setIsSongDetailOpen(false)
                    handleEditSong(selectedSong)
                  }} className="bg-purple-600 hover:bg-purple-700">
                    Edit Lagu
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Jadwal & Event</h2>
              <Button size="sm" className="bg-purple-600 hover:bg-purple-700" onClick={openAddEventDialog}>
                <Plus className="h-4 w-4 mr-2" />
                Tambah Event
              </Button>
            </div>
            
            <div className="space-y-3">
              {events.map((event) => (
                <Card key={event.id} className="bg-gray-800 border-gray-700">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold">{event.title}</h3>
                        <div className="mt-2 space-y-1 text-sm text-gray-400">
                          <p>📅 {event.date}</p>
                          <p>🕐 {event.time}</p>
                          <p>📍 {event.location}</p>
                          {event.notes && (
                            <p className="mt-2 text-xs">📝 {event.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge variant={event.type === "practice" ? "secondary" : "default"} 
                               className={event.type === "practice" ? "bg-gray-700" : "bg-purple-600"}>
                          {event.type === "practice" ? "Latihan" : "Gig"}
                        </Badge>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" onClick={() => handleEditEvent(event)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteEvent(event.id)}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Add/Edit Event Dialog */}
            <Dialog open={isEventDialogOpen} onOpenChange={setIsEventDialogOpen}>
              <DialogContent className="bg-gray-800 border-gray-700 text-white">
                <DialogHeader>
                  <DialogTitle>{editingEvent ? "Edit Event" : "Tambah Event Baru"}</DialogTitle>
                  <DialogDescription>
                    {editingEvent ? "Edit informasi event" : "Tambah event baru untuk jadwal Masterblack"}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="title" className="text-right">Judul</Label>
                    <Input
                      id="title"
                      value={editingEvent ? editingEvent.title : newEvent.title}
                      onChange={(e) => editingEvent 
                        ? setEditingEvent({...editingEvent, title: e.target.value})
                        : setNewEvent({...newEvent, title: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="date" className="text-right">Tanggal</Label>
                    <Input
                      id="date"
                      type="date"
                      value={editingEvent ? editingEvent.date : newEvent.date}
                      onChange={(e) => editingEvent 
                        ? setEditingEvent({...editingEvent, date: e.target.value})
                        : setNewEvent({...newEvent, date: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="time" className="text-right">Waktu</Label>
                    <Input
                      id="time"
                      type="time"
                      value={editingEvent ? editingEvent.time : newEvent.time}
                      onChange={(e) => editingEvent 
                        ? setEditingEvent({...editingEvent, time: e.target.value})
                        : setNewEvent({...newEvent, time: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="location" className="text-right">Lokasi</Label>
                    <Input
                      id="location"
                      value={editingEvent ? editingEvent.location : newEvent.location}
                      onChange={(e) => editingEvent 
                        ? setEditingEvent({...editingEvent, location: e.target.value})
                        : setNewEvent({...newEvent, location: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="type" className="text-right">Tipe</Label>
                    <Select 
                      value={editingEvent ? editingEvent.type : newEvent.type}
                      onValueChange={(value) => editingEvent 
                        ? setEditingEvent({...editingEvent, type: value})
                        : setNewEvent({...newEvent, type: value})
                      }
                    >
                      <SelectTrigger className="col-span-3 bg-gray-700 border-gray-600">
                        <SelectValue placeholder="Pilih tipe" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="practice">Latihan</SelectItem>
                        <SelectItem value="performance">Gig/Pertunjukan</SelectItem>
                        <SelectItem value="meeting">Meeting</SelectItem>
                        <SelectItem value="recording">Recording</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="notes" className="text-right">Catatan</Label>
                    <textarea
                      id="notes"
                      value={editingEvent ? editingEvent.notes : newEvent.notes}
                      onChange={(e) => editingEvent 
                        ? setEditingEvent({...editingEvent, notes: e.target.value})
                        : setNewEvent({...newEvent, notes: e.target.value})
                      }
                      className="col-span-3 bg-gray-700 border-gray-600 text-white p-2 rounded-md min-h-[80px] resize-none"
                      placeholder="Catatan tambahan..."
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsEventDialogOpen(false)}>
                    Batal
                  </Button>
                  <Button onClick={handleAddEvent} className="bg-purple-600 hover:bg-purple-700">
                    {editingEvent ? "Update" : "Tambah"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-4">
            <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-700/50">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-lg animate-pulse">
                    M
                  </div>
                  <div className="text-center md:text-left flex-1">
                    <h2 className="text-3xl font-bold text-white mb-2">{bandProfile.name}</h2>
                    <p className="text-lg text-purple-300 mb-1">{bandProfile.genre}</p>
                    <p className="text-sm text-gray-400">Since {bandProfile.formedYear}</p>
                    <p className="mt-4 text-gray-300 max-w-2xl">{bandProfile.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="bg-gray-800 border-gray-700 text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-purple-400">{members.length}</div>
                  <p className="text-sm text-gray-400">Anggota</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800 border-gray-700 text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-blue-400">{songs.length}</div>
                  <p className="text-sm text-gray-400">Lagu</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800 border-gray-700 text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-400">{upcomingEvents}</div>
                  <p className="text-sm text-gray-400">Event Akan Datang</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800 border-gray-700 text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-orange-400">{totalPracticeHours}h</div>
                  <p className="text-sm text-gray-400">Jam Latihan</p>
                </CardContent>
              </Card>
            </div>

            {/* Achievements */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-yellow-400" />
                  Prestasi & Penghargaan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {bandProfile.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700/70 transition-colors">
                      <Star className="h-5 w-5 text-yellow-400" />
                      <span className="text-sm">{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="h-5 w-5 text-blue-400" />
                  Media Sosial
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700/70 transition-colors">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold">IG</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Instagram</p>
                      <p className="text-xs text-gray-400">{bandProfile.socialMedia.instagram}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700/70 transition-colors">
                    <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold">YT</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">YouTube</p>
                      <p className="text-xs text-gray-400">{bandProfile.socialMedia.youtube}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700/70 transition-colors">
                    <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold">SP</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Spotify</p>
                      <p className="text-xs text-gray-400">{bandProfile.socialMedia.spotify}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle>Aksi Cepat</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600/20">
                    <Download className="h-4 w-4 mr-2" />
                    Export Data
                  </Button>
                  <Button variant="outline" className="border-blue-600 text-blue-400 hover:bg-blue-600/20">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Profile
                  </Button>
                  <Button variant="outline" className="border-green-600 text-green-400 hover:bg-green-600/20">
                    <Upload className="h-4 w-4 mr-2" />
                    Backup
                  </Button>
                  <Button variant="outline" className="border-orange-600 text-orange-400 hover:bg-orange-600/20">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 md:hidden">
        <div className="grid grid-cols-5">
          <Button 
            variant="ghost" 
            className="h-16 flex-col text-white hover:bg-gray-800"
            onClick={() => setActiveTab("dashboard")}
          >
            <Home className="h-5 w-5 mb-1" />
            <span className="text-xs">Home</span>
          </Button>
          <Button 
            variant="ghost" 
            className="h-16 flex-col text-white hover:bg-gray-800"
            onClick={() => setActiveTab("members")}
          >
            <Users className="h-5 w-5 mb-1" />
            <span className="text-xs">Anggota</span>
          </Button>
          <Button 
            variant="ghost" 
            className="h-16 flex-col text-white hover:bg-gray-800"
            onClick={() => setActiveTab("songs")}
          >
            <Music className="h-5 w-5 mb-1" />
            <span className="text-xs">Lagu</span>
          </Button>
          <Button 
            variant="ghost" 
            className="h-16 flex-col text-white hover:bg-gray-800"
            onClick={() => setActiveTab("schedule")}
          >
            <Calendar className="h-5 w-5 mb-1" />
            <span className="text-xs">Jadwal</span>
          </Button>
          <Button 
            variant="ghost" 
            className="h-16 flex-col text-white hover:bg-gray-800"
            onClick={() => setActiveTab("profile")}
          >
            <Info className="h-5 w-5 mb-1" />
            <span className="text-xs">Profil</span>
          </Button>
        </div>
      </nav>
    </div>
  )
}
