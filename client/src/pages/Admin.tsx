import { PageTransition } from "@/components/PageTransition";
import { useProfile, useGallery } from "@/hooks/use-profile";
import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Save, Image, User, RefreshCw, Lock, LogOut, Upload, GraduationCap, Briefcase, Users, Mail, Check, Eye } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { GalleryItem, ContactMessage } from "@shared/schema";

function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password }),
      });
      
      if (res.ok) {
        onLogin();
      } else {
        const data = await res.json();
        setError(data.message || "Login failed");
      }
    } catch {
      setError("Connection error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <Card className="w-full max-w-md bg-zinc-900 border-white/10">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <CardTitle className="text-white text-2xl">Admin Access</CardTitle>
          <CardDescription>Enter your password to manage content</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="password" className="text-gray-300">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-black border-white/20 text-white"
                placeholder="Enter admin password"
                data-testid="input-admin-password"
              />
            </div>
            {error && (
              <p className="text-red-400 text-sm">{error}</p>
            )}
            <Button 
              type="submit" 
              className="w-full"
              disabled={loading}
              data-testid="button-admin-login"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin mr-2" /> : <Lock className="w-4 h-4 mr-2" />}
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Admin() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: galleryItems, isLoading: galleryLoading } = useGallery();
  const { toast } = useToast();

  // Check admin status
  const { data: authStatus, isLoading: authLoading, refetch: refetchAuth } = useQuery({
    queryKey: ["/api/admin/status"],
    queryFn: async () => {
      const res = await fetch("/api/admin/status", { credentials: "include" });
      return res.json();
    },
  });

  const isAdmin = authStatus?.isAdmin;

  // Fetch contact messages
  const { data: messages = [], refetch: refetchMessages } = useQuery<ContactMessage[]>({
    queryKey: ["/api/messages"],
    queryFn: async () => {
      const res = await fetch("/api/messages", { credentials: "include" });
      if (!res.ok) return [];
      return res.json();
    },
    enabled: isAdmin,
  });

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: "",
    title: "",
    bio: "",
    height: "",
    location: "",
    email: "",
    phone: "",
    salary: "",
  });

  // Education entries
  const [educationList, setEducationList] = useState<Array<{degree: string; year: string; school: string}>>([]);
  const [newEducation, setNewEducation] = useState({ degree: "", year: "", school: "" });

  // Career entries  
  const [careerList, setCareerList] = useState<Array<{company: string; role: string; period: string; description: string}>>([]);
  const [newCareer, setNewCareer] = useState({ company: "", role: "", period: "", description: "" });

  // Family details
  const [familyDetails, setFamilyDetails] = useState({ father: "", mother: "", sister: "" });

  // New gallery item form
  const [newImage, setNewImage] = useState({
    imageUrl: "",
    category: "portrait",
    caption: "",
  });
  
  // File upload state
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync form with profile when it loads using useEffect
  useEffect(() => {
    if (profile) {
      setProfileForm({
        name: profile.name || "",
        title: profile.title || "",
        bio: profile.bio || "",
        height: profile.height || "",
        location: profile.location || "",
        email: profile.email || "",
        phone: profile.phone || "",
        salary: profile.salary || "",
      });
      
      // Sync education, career, and family from profile.details
      const details = profile.details as Record<string, unknown> || {};
      if (Array.isArray(details.education)) {
        setEducationList(details.education);
      }
      if (Array.isArray(details.career)) {
        setCareerList(details.career);
      }
      if (details.family && typeof details.family === 'object') {
        const family = details.family as Record<string, string>;
        setFamilyDetails({
          father: family.father || "",
          mother: family.mother || "",
          sister: family.sister || "",
        });
      }
    }
  }, [profile]);

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", "/api/admin/logout");
    },
    onSuccess: () => {
      refetchAuth();
      toast({ title: "Logged Out", description: "You have been logged out." });
    },
  });

  // Profile update mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      return apiRequest("PATCH", "/api/profile", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/profile"] });
      toast({ title: "Profile Updated", description: "Your bio data has been saved." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update profile. Please login again.", variant: "destructive" });
    },
  });

  // Add gallery item mutation
  const addGalleryMutation = useMutation({
    mutationFn: async (data: typeof newImage) => {
      return apiRequest("POST", "/api/gallery", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      setNewImage({ imageUrl: "", category: "portrait", caption: "" });
      toast({ title: "Photo Added", description: "New photo has been added to your gallery." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add photo. Please login again.", variant: "destructive" });
    },
  });

  // Delete gallery item mutation
  const deleteGalleryMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("DELETE", `/api/gallery/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({ title: "Photo Deleted", description: "Photo has been removed from your gallery." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete photo. Please login again.", variant: "destructive" });
    },
  });

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const details = {
      ...(profile?.details as Record<string, unknown> || {}),
      education: educationList,
      career: careerList,
      family: familyDetails,
    };
    updateProfileMutation.mutate({ ...profileForm, details });
  };

  // Education management
  const addEducation = () => {
    if (newEducation.degree && newEducation.year) {
      setEducationList([...educationList, { ...newEducation }]);
      setNewEducation({ degree: "", year: "", school: "" });
    }
  };
  const removeEducation = (index: number) => {
    setEducationList(educationList.filter((_, i) => i !== index));
  };

  // Career management
  const addCareer = () => {
    if (newCareer.company && newCareer.role) {
      setCareerList([...careerList, { ...newCareer }]);
      setNewCareer({ company: "", role: "", period: "", description: "" });
    }
  };
  const removeCareer = (index: number) => {
    setCareerList(careerList.filter((_, i) => i !== index));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleAddImage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedFile) {
      toast({ title: "Error", description: "Please select a photo from your computer.", variant: "destructive" });
      return;
    }

    setUploading(true);
    
    try {
      // Upload the file first
      const formData = new FormData();
      formData.append("photo", selectedFile);
      
      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      
      if (!uploadRes.ok) {
        throw new Error("Upload failed");
      }
      
      const { imageUrl } = await uploadRes.json();
      
      // Now add to gallery
      addGalleryMutation.mutate({
        imageUrl,
        category: newImage.category,
        caption: newImage.caption,
      });
      
      // Reset form
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch {
      toast({ title: "Error", description: "Failed to upload photo. Please try again.", variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  // Show loading state
  if (authLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <RefreshCw className="w-8 h-8 animate-spin text-white" />
      </div>
    );
  }

  // Show login form if not authenticated
  if (!isAdmin) {
    return <LoginForm onLogin={() => refetchAuth()} />;
  }

  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-4 min-h-screen bg-black">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-gray-500 mb-4">Control Panel</p>
            <h1 className="font-display text-4xl md:text-5xl text-white">Admin Dashboard</h1>
            <p className="text-gray-400 mt-4">Manage your profile and gallery easily</p>
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-4"
              onClick={() => logoutMutation.mutate()}
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </Button>
          </motion.div>

          <Tabs defaultValue="messages" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-zinc-900 border border-white/10">
              <TabsTrigger value="messages" className="data-[state=active]:bg-white data-[state=active]:text-black" data-testid="tab-messages">
                <Mail className="w-4 h-4 mr-2" /> Messages
              </TabsTrigger>
              <TabsTrigger value="gallery" className="data-[state=active]:bg-white data-[state=active]:text-black" data-testid="tab-gallery">
                <Image className="w-4 h-4 mr-2" /> Gallery
              </TabsTrigger>
              <TabsTrigger value="profile" className="data-[state=active]:bg-white data-[state=active]:text-black" data-testid="tab-profile">
                <User className="w-4 h-4 mr-2" /> Profile
              </TabsTrigger>
            </TabsList>

            {/* Messages Tab */}
            <TabsContent value="messages" className="mt-8">
              <Card className="bg-zinc-900 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Mail className="w-5 h-5" /> Contact Messages
                  </CardTitle>
                  <CardDescription>
                    Messages received from visitors via the contact form
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {messages.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No messages yet</p>
                      <p className="text-sm">Messages from visitors will appear here</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {messages.map((msg) => (
                        <div 
                          key={msg.id} 
                          className={`p-4 border rounded-lg ${msg.read ? 'border-white/10 bg-zinc-800/30' : 'border-white/20 bg-zinc-800'}`}
                          data-testid={`message-${msg.id}`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className="text-white font-medium">{msg.name}</h4>
                              <a href={`mailto:${msg.email}`} className="text-sm text-blue-400 hover:underline">{msg.email}</a>
                            </div>
                            <div className="flex items-center gap-2">
                              {!msg.read && (
                                <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded">New</span>
                              )}
                              <span className="text-xs text-gray-500">
                                {new Date(msg.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <p className="text-gray-300 text-sm whitespace-pre-wrap">{msg.message}</p>
                          <div className="flex gap-2 mt-3">
                            {!msg.read && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={async () => {
                                  try {
                                    await apiRequest('PATCH', `/api/messages/${msg.id}/read`);
                                    queryClient.invalidateQueries({ queryKey: ['/api/messages'] });
                                    toast({ title: "Marked as read" });
                                  } catch {
                                    toast({ title: "Error", description: "Failed to mark as read", variant: "destructive" });
                                  }
                                }}
                                data-testid={`button-mark-read-${msg.id}`}
                              >
                                <Check className="w-3 h-3 mr-1" /> Mark Read
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={async () => {
                                try {
                                  await apiRequest('DELETE', `/api/messages/${msg.id}`);
                                  queryClient.invalidateQueries({ queryKey: ['/api/messages'] });
                                  toast({ title: "Message deleted" });
                                } catch {
                                  toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
                                }
                              }}
                              data-testid={`button-delete-message-${msg.id}`}
                            >
                              <Trash2 className="w-3 h-3 mr-1" /> Delete
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Gallery Management Tab */}
            <TabsContent value="gallery" className="mt-8">
              <Card className="bg-zinc-900 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Plus className="w-5 h-5" /> Add New Photo
                  </CardTitle>
                  <CardDescription>Add a new photo to your gallery</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddImage} className="space-y-4">
                    <div className="grid gap-4">
                      <div>
                        <Label className="text-gray-300">Select Photo</Label>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleFileSelect}
                          className="hidden"
                          data-testid="input-file"
                        />
                        <div className="flex gap-3 items-center mt-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => fileInputRef.current?.click()}
                            className="flex-1"
                            data-testid="button-choose-file"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            {selectedFile ? "Change Photo" : "Choose Photo from Computer"}
                          </Button>
                        </div>
                        {selectedFile && (
                          <div className="mt-3 p-3 bg-black/50 rounded-md border border-white/10">
                            <p className="text-sm text-green-400 flex items-center gap-2">
                              <Image className="w-4 h-4" />
                              {selectedFile.name}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="category" className="text-gray-300">Category</Label>
                          <Select value={newImage.category} onValueChange={(v) => setNewImage({ ...newImage, category: v })}>
                            <SelectTrigger className="bg-black border-white/20 text-white" data-testid="select-category">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="portrait">Portrait</SelectItem>
                              <SelectItem value="fashion">Fashion</SelectItem>
                              <SelectItem value="lifestyle">Lifestyle</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="caption" className="text-gray-300">Caption</Label>
                          <Input
                            id="caption"
                            placeholder="Photo description"
                            value={newImage.caption}
                            onChange={(e) => setNewImage({ ...newImage, caption: e.target.value })}
                            className="bg-black border-white/20 text-white"
                            data-testid="input-caption"
                          />
                        </div>
                      </div>
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full"
                      disabled={uploading || addGalleryMutation.isPending || !selectedFile}
                      data-testid="button-add-photo"
                    >
                      {(uploading || addGalleryMutation.isPending) ? <RefreshCw className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                      {uploading ? "Uploading..." : "Add Photo to Gallery"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900 border-white/10 mt-6">
                <CardHeader>
                  <CardTitle className="text-white">Current Photos ({galleryItems?.length || 0})</CardTitle>
                  <CardDescription>Click delete to remove any photo</CardDescription>
                </CardHeader>
                <CardContent>
                  {galleryLoading && (
                    <div className="text-center py-8">
                      <RefreshCw className="w-6 h-6 animate-spin mx-auto text-gray-500" />
                    </div>
                  )}
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {galleryItems?.map((item: GalleryItem) => (
                      <div key={item.id} className="relative group" data-testid={`admin-gallery-item-${item.id}`}>
                        <img 
                          src={item.imageUrl} 
                          alt={item.caption || "Gallery"} 
                          className="w-full aspect-square object-cover rounded-md"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-md flex items-center justify-center">
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => deleteGalleryMutation.mutate(item.id)}
                            disabled={deleteGalleryMutation.isPending}
                            data-testid={`button-delete-${item.id}`}
                          >
                            <Trash2 className="w-4 h-4 mr-1" /> Delete
                          </Button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 truncate">{item.caption || item.category}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Profile Management Tab */}
            <TabsContent value="profile" className="mt-8">
              <Card className="bg-zinc-900 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <User className="w-5 h-5" /> Edit Profile
                  </CardTitle>
                  <CardDescription>Update your bio data information</CardDescription>
                </CardHeader>
                <CardContent>
                  {profileLoading ? (
                    <div className="text-center py-8">
                      <RefreshCw className="w-6 h-6 animate-spin mx-auto text-gray-500" />
                    </div>
                  ) : (
                    <form onSubmit={handleProfileSubmit} className="space-y-6">
                      <div className="grid gap-4">
                        <div>
                          <Label htmlFor="name" className="text-gray-300">Full Name</Label>
                          <Input
                            id="name"
                            value={profileForm.name}
                            onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                            className="bg-black border-white/20 text-white"
                            data-testid="input-name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="title" className="text-gray-300">Title / Tagline</Label>
                          <Input
                            id="title"
                            value={profileForm.title}
                            onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                            className="bg-black border-white/20 text-white"
                            data-testid="input-title"
                          />
                        </div>
                        <div>
                          <Label htmlFor="bio" className="text-gray-300">Bio</Label>
                          <Textarea
                            id="bio"
                            value={profileForm.bio}
                            onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                            className="bg-black border-white/20 text-white min-h-[100px]"
                            data-testid="input-bio"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="height" className="text-gray-300">Height</Label>
                            <Input
                              id="height"
                              value={profileForm.height}
                              onChange={(e) => setProfileForm({ ...profileForm, height: e.target.value })}
                              className="bg-black border-white/20 text-white"
                              placeholder="5'11&quot;"
                              data-testid="input-height"
                            />
                          </div>
                          <div>
                            <Label htmlFor="location" className="text-gray-300">Location</Label>
                            <Input
                              id="location"
                              value={profileForm.location}
                              onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                              className="bg-black border-white/20 text-white"
                              data-testid="input-location"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="email" className="text-gray-300">Email</Label>
                            <Input
                              id="email"
                              type="email"
                              value={profileForm.email}
                              onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                              className="bg-black border-white/20 text-white"
                              data-testid="input-email"
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone" className="text-gray-300">Phone</Label>
                            <Input
                              id="phone"
                              value={profileForm.phone}
                              onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                              className="bg-black border-white/20 text-white"
                              placeholder="+1 (555) 123-4567"
                              data-testid="input-phone"
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="salary" className="text-gray-300">Salary / Income</Label>
                          <Input
                            id="salary"
                            value={profileForm.salary}
                            onChange={(e) => setProfileForm({ ...profileForm, salary: e.target.value })}
                            className="bg-black border-white/20 text-white"
                            placeholder="$120,000/yr"
                            data-testid="input-salary"
                          />
                        </div>
                      </div>

                      {/* Education Section */}
                      <div className="border-t border-white/10 pt-6 mt-6">
                        <div className="flex items-center gap-2 mb-4">
                          <GraduationCap className="w-5 h-5 text-gray-400" />
                          <h3 className="text-lg font-medium text-white">Education</h3>
                        </div>
                        
                        {educationList.map((edu, index) => (
                          <div key={index} className="flex items-center gap-2 mb-2 p-3 bg-black/50 rounded-md" data-testid={`education-item-${index}`}>
                            <div className="flex-1">
                              <p className="text-white text-sm">{edu.degree}</p>
                              <p className="text-gray-500 text-xs">{edu.school} • {edu.year}</p>
                            </div>
                            <Button type="button" variant="ghost" size="sm" onClick={() => removeEducation(index)} data-testid={`button-remove-education-${index}`}>
                              <Trash2 className="w-4 h-4 text-red-400" />
                            </Button>
                          </div>
                        ))}
                        
                        <div className="grid grid-cols-3 gap-2 mt-3">
                          <Input
                            placeholder="Degree"
                            value={newEducation.degree}
                            onChange={(e) => setNewEducation({ ...newEducation, degree: e.target.value })}
                            className="bg-black border-white/20 text-white text-sm"
                            data-testid="input-new-education-degree"
                          />
                          <Input
                            placeholder="School"
                            value={newEducation.school}
                            onChange={(e) => setNewEducation({ ...newEducation, school: e.target.value })}
                            className="bg-black border-white/20 text-white text-sm"
                            data-testid="input-new-education-school"
                          />
                          <div className="flex gap-2">
                            <Input
                              placeholder="Year"
                              value={newEducation.year}
                              onChange={(e) => setNewEducation({ ...newEducation, year: e.target.value })}
                              className="bg-black border-white/20 text-white text-sm"
                              data-testid="input-new-education-year"
                            />
                            <Button type="button" size="sm" onClick={addEducation} data-testid="button-add-education">
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Career Section */}
                      <div className="border-t border-white/10 pt-6 mt-6">
                        <div className="flex items-center gap-2 mb-4">
                          <Briefcase className="w-5 h-5 text-gray-400" />
                          <h3 className="text-lg font-medium text-white">Career History</h3>
                        </div>
                        
                        {careerList.map((job, index) => (
                          <div key={index} className="flex items-center gap-2 mb-2 p-3 bg-black/50 rounded-md" data-testid={`career-item-${index}`}>
                            <div className="flex-1">
                              <p className="text-white text-sm">{job.role} at {job.company}</p>
                              <p className="text-gray-500 text-xs">{job.period} • {job.description}</p>
                            </div>
                            <Button type="button" variant="ghost" size="sm" onClick={() => removeCareer(index)} data-testid={`button-remove-career-${index}`}>
                              <Trash2 className="w-4 h-4 text-red-400" />
                            </Button>
                          </div>
                        ))}
                        
                        <div className="grid grid-cols-2 gap-2 mt-3">
                          <Input
                            placeholder="Company"
                            value={newCareer.company}
                            onChange={(e) => setNewCareer({ ...newCareer, company: e.target.value })}
                            className="bg-black border-white/20 text-white text-sm"
                            data-testid="input-new-career-company"
                          />
                          <Input
                            placeholder="Role/Title"
                            value={newCareer.role}
                            onChange={(e) => setNewCareer({ ...newCareer, role: e.target.value })}
                            className="bg-black border-white/20 text-white text-sm"
                            data-testid="input-new-career-role"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2 mt-2">
                          <Input
                            placeholder="Period (e.g., 2020-Present)"
                            value={newCareer.period}
                            onChange={(e) => setNewCareer({ ...newCareer, period: e.target.value })}
                            className="bg-black border-white/20 text-white text-sm"
                            data-testid="input-new-career-period"
                          />
                          <Input
                            placeholder="Brief description"
                            value={newCareer.description}
                            onChange={(e) => setNewCareer({ ...newCareer, description: e.target.value })}
                            className="bg-black border-white/20 text-white text-sm"
                            data-testid="input-new-career-description"
                          />
                          <Button type="button" onClick={addCareer} data-testid="button-add-career">
                            <Plus className="w-4 h-4 mr-1" /> Add
                          </Button>
                        </div>
                      </div>

                      {/* Family Section */}
                      <div className="border-t border-white/10 pt-6 mt-6">
                        <div className="flex items-center gap-2 mb-4">
                          <Users className="w-5 h-5 text-gray-400" />
                          <h3 className="text-lg font-medium text-white">Family Details</h3>
                        </div>
                        
                        <div className="grid gap-3">
                          <div>
                            <Label className="text-gray-300 text-sm">Father</Label>
                            <Input
                              placeholder="Father's name and occupation"
                              value={familyDetails.father}
                              onChange={(e) => setFamilyDetails({ ...familyDetails, father: e.target.value })}
                              className="bg-black border-white/20 text-white"
                              data-testid="input-family-father"
                            />
                          </div>
                          <div>
                            <Label className="text-gray-300 text-sm">Mother</Label>
                            <Input
                              placeholder="Mother's name and occupation"
                              value={familyDetails.mother}
                              onChange={(e) => setFamilyDetails({ ...familyDetails, mother: e.target.value })}
                              className="bg-black border-white/20 text-white"
                              data-testid="input-family-mother"
                            />
                          </div>
                          <div>
                            <Label className="text-gray-300 text-sm">Siblings</Label>
                            <Input
                              placeholder="Sibling's name and details"
                              value={familyDetails.sister}
                              onChange={(e) => setFamilyDetails({ ...familyDetails, sister: e.target.value })}
                              className="bg-black border-white/20 text-white"
                              data-testid="input-family-sister"
                            />
                          </div>
                        </div>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full mt-6"
                        disabled={updateProfileMutation.isPending}
                        data-testid="button-save-profile"
                      >
                        {updateProfileMutation.isPending ? <RefreshCw className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                        Save All Profile Data
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </PageTransition>
  );
}
