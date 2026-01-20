import { PageTransition } from "@/components/PageTransition";
import { useProfile, useGallery } from "@/hooks/use-profile";
import { useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Save, Image, User, RefreshCw } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Admin() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: galleryItems, isLoading: galleryLoading } = useGallery();
  const { toast } = useToast();

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: "",
    title: "",
    bio: "",
    height: "",
    location: "",
    email: "",
    salary: "",
  });

  // New gallery item form
  const [newImage, setNewImage] = useState({
    imageUrl: "",
    category: "portrait",
    caption: "",
  });

  // Update profile form when data loads
  useState(() => {
    if (profile) {
      setProfileForm({
        name: profile.name || "",
        title: profile.title || "",
        bio: profile.bio || "",
        height: profile.height || "",
        location: profile.location || "",
        email: profile.email || "",
        salary: profile.salary || "",
      });
    }
  });

  // Profile update mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (data: typeof profileForm) => {
      return apiRequest("PATCH", "/api/profile", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/profile"] });
      toast({ title: "Profile Updated", description: "Your bio data has been saved." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update profile.", variant: "destructive" });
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
      toast({ title: "Error", description: "Failed to add photo.", variant: "destructive" });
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
      toast({ title: "Error", description: "Failed to delete photo.", variant: "destructive" });
    },
  });

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileMutation.mutate(profileForm);
  };

  const handleAddImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImage.imageUrl) {
      toast({ title: "Error", description: "Please enter an image URL.", variant: "destructive" });
      return;
    }
    addGalleryMutation.mutate(newImage);
  };

  // Sync form with profile when it loads
  if (profile && !profileForm.name) {
    setProfileForm({
      name: profile.name || "",
      title: profile.title || "",
      bio: profile.bio || "",
      height: profile.height || "",
      location: profile.location || "",
      email: profile.email || "",
      salary: profile.salary || "",
    });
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
          </motion.div>

          <Tabs defaultValue="gallery" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-zinc-900 border border-white/10">
              <TabsTrigger value="gallery" className="data-[state=active]:bg-white data-[state=active]:text-black" data-testid="tab-gallery">
                <Image className="w-4 h-4 mr-2" /> Gallery
              </TabsTrigger>
              <TabsTrigger value="profile" className="data-[state=active]:bg-white data-[state=active]:text-black" data-testid="tab-profile">
                <User className="w-4 h-4 mr-2" /> Profile
              </TabsTrigger>
            </TabsList>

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
                        <Label htmlFor="imageUrl" className="text-gray-300">Image URL</Label>
                        <Input
                          id="imageUrl"
                          placeholder="/images/high_res/your-photo.jpg"
                          value={newImage.imageUrl}
                          onChange={(e) => setNewImage({ ...newImage, imageUrl: e.target.value })}
                          className="bg-black border-white/20 text-white"
                          data-testid="input-image-url"
                        />
                        <p className="text-xs text-gray-500 mt-1">Tip: Upload photos to /images/high_res/ folder</p>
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
                      disabled={addGalleryMutation.isPending}
                      data-testid="button-add-photo"
                    >
                      {addGalleryMutation.isPending ? <RefreshCw className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                      Add Photo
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
                    {galleryItems?.map((item) => (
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
                      </div>
                      <Button 
                        type="submit" 
                        className="w-full"
                        disabled={updateProfileMutation.isPending}
                        data-testid="button-save-profile"
                      >
                        {updateProfileMutation.isPending ? <RefreshCw className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                        Save Profile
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
