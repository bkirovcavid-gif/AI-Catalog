import { useState, useEffect } from "react";
import { 
  useAdminListAnnouncements, 
  useAdminListSubmissions,
  useAdminUpdateSubmission,
  useAdminCreateAnnouncement,
  useAdminUpdateAnnouncement,
  useAdminDeleteAnnouncement
} from "@workspace/api-client-react";
import { useI18n } from "@/lib/i18n";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Check, X, Trash2, Plus, Loader2 } from "lucide-react";
import { format } from "date-fns";

function AdminAuth({ onAuth }: { onAuth: (token: string) => void }) {
  const [token, setToken] = useState("");
  const { t } = useI18n();

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <div className="max-w-md w-full p-8 rounded-2xl bg-card border border-card-border space-y-6">
        <h1 className="text-2xl font-bold">{t("admin.login_title")}</h1>
        <div className="space-y-4">
          <Input 
            type="password" 
            value={token} 
            onChange={(e) => setToken(e.target.value)} 
            placeholder={t("admin.token_placeholder")}
            className="bg-secondary/50 h-12"
          />
          <Button 
            className="w-full h-12" 
            onClick={() => onAuth(token)}
            disabled={!token}
          >
            {t("admin.login_button")}
          </Button>
        </div>
      </div>
    </div>
  );
}

function SubmissionsTab() {
  const { t } = useI18n();
  const { data: submissions, isLoading, refetch } = useAdminListSubmissions({});
  const updateSubmission = useAdminUpdateSubmission();

  const handleUpdate = (id: number, status: string) => {
    updateSubmission.mutate({ id, data: { status } }, {
      onSuccess: () => refetch()
    });
  };

  if (isLoading) return <div className="py-20 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>;

  if (!submissions || submissions.length === 0) {
    return <div className="py-20 text-center text-muted-foreground border border-dashed rounded-xl">{t("admin.no_submissions")}</div>;
  }

  return (
    <div className="space-y-4">
      {submissions.map(sub => (
        <Card key={sub.id} className="bg-card/50">
          <CardContent className="p-6 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-3">
                <h3 className="font-semibold text-lg">{sub.name}</h3>
                <Badge variant={sub.status === 'pending' ? 'secondary' : sub.status === 'approved' ? 'default' : 'destructive'} className="uppercase text-[10px]">
                  {t(`submit.${sub.status}`) || sub.status}
                </Badge>
              </div>
              <a href={sub.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline block">
                {sub.websiteUrl}
              </a>
              <p className="text-sm text-muted-foreground">{sub.description}</p>
              <div className="text-xs text-muted-foreground flex gap-4 pt-2">
                {sub.category && <span>Category: {sub.category}</span>}
                {sub.submitterEmail && <span>Email: {sub.submitterEmail}</span>}
                <span>{format(new Date(sub.createdAt), "MMM d, yyyy")}</span>
              </div>
            </div>

            {sub.status === 'pending' && (
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="border-green-500/50 text-green-500 hover:bg-green-500/10" onClick={() => handleUpdate(sub.id, "approved")} disabled={updateSubmission.isPending}>
                  <Check className="w-4 h-4 mr-2" /> Approve
                </Button>
                <Button size="sm" variant="outline" className="border-destructive/50 text-destructive hover:bg-destructive/10" onClick={() => handleUpdate(sub.id, "rejected")} disabled={updateSubmission.isPending}>
                  <X className="w-4 h-4 mr-2" /> Reject
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function AnnouncementsTab() {
  const { t } = useI18n();
  const { data: announcements, isLoading, refetch } = useAdminListAnnouncements();
  const createAnnouncement = useAdminCreateAnnouncement();
  const updateAnnouncement = useAdminUpdateAnnouncement();
  const deleteAnnouncement = useAdminDeleteAnnouncement();

  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({ messageEn: "", messageRu: "", messageTr: "", messageZh: "", link: "", isActive: true });

  const handleCreate = () => {
    createAnnouncement.mutate({ data: formData }, {
      onSuccess: () => {
        setIsCreating(false);
        setFormData({ messageEn: "", messageRu: "", messageTr: "", messageZh: "", link: "", isActive: true });
        refetch();
      }
    });
  };

  const handleToggle = (id: number, isActive: boolean) => {
    updateAnnouncement.mutate({ id, data: { isActive } }, {
      onSuccess: () => refetch()
    });
  };

  const handleDelete = (id: number) => {
    if(confirm("Delete this announcement?")) {
      deleteAnnouncement.mutate({ id }, { onSuccess: () => refetch() });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setIsCreating(!isCreating)} variant={isCreating ? "secondary" : "default"}>
          {isCreating ? "Cancel" : <><Plus className="w-4 h-4 mr-2" /> Create Announcement</>}
        </Button>
      </div>

      {isCreating && (
        <Card className="border-primary/20">
          <CardContent className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-medium">EN Message</label>
                <Input value={formData.messageEn} onChange={e => setFormData({...formData, messageEn: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">RU Message</label>
                <Input value={formData.messageRu} onChange={e => setFormData({...formData, messageRu: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">TR Message</label>
                <Input value={formData.messageTr} onChange={e => setFormData({...formData, messageTr: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium">ZH Message</label>
                <Input value={formData.messageZh} onChange={e => setFormData({...formData, messageZh: e.target.value})} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium">Link (Optional)</label>
              <Input value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} placeholder="https://..." />
            </div>
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-2">
                <Switch checked={formData.isActive} onCheckedChange={c => setFormData({...formData, isActive: c})} />
                <span className="text-sm">Active immediately</span>
              </div>
              <Button onClick={handleCreate} disabled={!formData.messageEn || createAnnouncement.isPending}>Save</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {isLoading ? (
        <div className="py-20 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>
      ) : !announcements || announcements.length === 0 ? (
        <div className="py-20 text-center text-muted-foreground border border-dashed rounded-xl">{t("admin.no_announcements")}</div>
      ) : (
        <div className="space-y-4">
          {announcements.map(ann => (
            <Card key={ann.id} className={`bg-card/50 ${ann.isActive ? 'border-primary/50' : 'opacity-60'}`}>
              <CardContent className="p-6 flex items-center justify-between gap-4">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={ann.isActive ? "default" : "secondary"} className="text-[10px] uppercase">
                      {ann.isActive ? "Active" : "Inactive"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{format(new Date(ann.createdAt), "MMM d, yyyy")}</span>
                  </div>
                  <p className="text-sm"><strong>EN:</strong> {ann.messageEn}</p>
                  {ann.link && <a href={ann.link} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline block pt-1">{ann.link}</a>}
                </div>
                
                <div className="flex items-center gap-4">
                  <Switch checked={ann.isActive} onCheckedChange={(c) => handleToggle(ann.id, c)} disabled={updateAnnouncement.isPending} />
                  <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(ann.id)} disabled={deleteAnnouncement.isPending}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Admin() {
  const { t } = useI18n();
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("x-admin-token");
    if (saved) setToken(saved);
  }, []);

  const handleAuth = (newToken: string) => {
    localStorage.setItem("x-admin-token", newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("x-admin-token");
    setToken(null);
  };

  if (!token) {
    return <AdminAuth onAuth={handleAuth} />;
  }

  return (
    <div className="flex-1 w-full py-12 px-4">
      <div className="container max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <Button variant="outline" size="sm" onClick={handleLogout}>{t("admin.logout")}</Button>
        </div>

        <Tabs defaultValue="submissions" className="w-full">
          <TabsList className="w-full max-w-md grid grid-cols-2 mb-8">
            <TabsTrigger value="submissions">{t("admin.submissions")}</TabsTrigger>
            <TabsTrigger value="announcements">{t("admin.announcements")}</TabsTrigger>
          </TabsList>
          
          <TabsContent value="submissions" className="mt-0">
            <SubmissionsTab />
          </TabsContent>
          
          <TabsContent value="announcements" className="mt-0">
            <AnnouncementsTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
