.class final Lio/github/novabyteondot/fluxgrid/LocalGame;
.super Ljava/lang/Object;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;
    }
.end annotation


# static fields
.field private static final API:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private static final BYTES:Ljava/util/regex/Pattern;

.field private static final CSP:Ljava/lang/String; = "default-src \'none\'; script-src \'self\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data: blob:; font-src \'self\' data:; media-src \'self\' data: blob:; connect-src \'self\' https://feldjydtilxlcpzzcfyd.supabase.co https://api.mainnet-beta.solana.com https://solana-rpc.publicnode.com https://mainnet.helius-rpc.com; base-uri \'none\'; form-action \'none\'; object-src \'none\'; frame-ancestors \'none\'"

.field static final HOME:Ljava/lang/String; = "https://novabyteondot.github.io/FluxGrid/"

.field static final HOST:Ljava/lang/String; = "novabyteondot.github.io"

.field static final PATH:Ljava/lang/String; = "/FluxGrid/"


# instance fields
.field private final assets:Landroid/content/res/AssetManager;

.field private final sizes:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .registers 5

    new-instance v0, Ljava/util/HashSet;

    const-string v1, "solana-rpc.publicnode.com"

    const-string v2, "mainnet.helius-rpc.com"

    const-string v3, "feldjydtilxlcpzzcfyd.supabase.co"

    const-string v4, "api.mainnet-beta.solana.com"

    filled-new-array {v3, v4, v1, v2}, [Ljava/lang/String;

    move-result-object v1

    invoke-static {v1}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    move-result-object v1

    invoke-direct {v0, v1}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    sput-object v0, Lio/github/novabyteondot/fluxgrid/LocalGame;->API:Ljava/util/Set;

    const-string v0, "bytes=([0-9]*)-([0-9]*)"

    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    move-result-object v0

    sput-object v0, Lio/github/novabyteondot/fluxgrid/LocalGame;->BYTES:Ljava/util/regex/Pattern;

    return-void
.end method

.method constructor <init>(Landroid/content/res/AssetManager;)V
    .registers 7
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/io/IOException;
        }
    .end annotation

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    new-instance v0, Ljava/util/HashMap;

    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    iput-object v0, p0, Lio/github/novabyteondot/fluxgrid/LocalGame;->sizes:Ljava/util/Map;

    iput-object p1, p0, Lio/github/novabyteondot/fluxgrid/LocalGame;->assets:Landroid/content/res/AssetManager;

    new-instance v0, Ljava/io/BufferedReader;

    new-instance v1, Ljava/io/InputStreamReader;

    const-string v2, "sizes.txt"

    invoke-virtual {p1, v2}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    move-result-object p1

    const-string v2, "UTF-8"

    invoke-direct {v1, p1, v2}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;Ljava/lang/String;)V

    invoke-direct {v0, v1}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;)V

    :goto_1e
    :try_start_1e
    invoke-virtual {v0}, Ljava/io/BufferedReader;->readLine()Ljava/lang/String;

    move-result-object p1

    if-eqz p1, :cond_3f

    const/16 v1, 0x20

    invoke-virtual {p1, v1}, Ljava/lang/String;->indexOf(I)I

    move-result v1

    iget-object v2, p0, Lio/github/novabyteondot/fluxgrid/LocalGame;->sizes:Ljava/util/Map;

    add-int/lit8 v3, v1, 0x1

    invoke-virtual {p1, v3}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object v3

    const/4 v4, 0x0

    invoke-virtual {p1, v4, v1}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    move-result-object p1

    invoke-static {p1}, Ljava/lang/Long;->valueOf(Ljava/lang/String;)Ljava/lang/Long;

    move-result-object p1

    invoke-interface {v2, v3, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_3e
    .catchall {:try_start_1e .. :try_end_3e} :catchall_43

    goto :goto_1e

    :cond_3f
    invoke-virtual {v0}, Ljava/io/BufferedReader;->close()V

    return-void

    :catchall_43
    move-exception p1

    :try_start_44
    invoke-virtual {v0}, Ljava/io/BufferedReader;->close()V
    :try_end_47
    .catchall {:try_start_44 .. :try_end_47} :catchall_48

    goto :goto_4c

    :catchall_48
    move-exception v0

    invoke-virtual {p1, v0}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    :goto_4c
    throw p1
.end method

.method private static error(ILjava/lang/String;J)Landroid/webkit/WebResourceResponse;
    .registers 11

    new-instance v5, Ljava/util/HashMap;

    invoke-direct {v5}, Ljava/util/HashMap;-><init>()V

    const-string v0, "Cache-Control"

    const-string v1, "no-store"

    invoke-interface {v5, v0, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    const/16 v0, 0x1a0

    if-ne p0, v0, :cond_23

    new-instance v0, Ljava/lang/StringBuilder;

    const-string v1, "bytes */"

    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0, p2, p3}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p2

    const-string p3, "Content-Range"

    invoke-interface {v5, p3, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    :cond_23
    new-instance p2, Landroid/webkit/WebResourceResponse;

    new-instance v6, Ljava/io/ByteArrayInputStream;

    const/4 p3, 0x0

    new-array p3, p3, [B

    invoke-direct {v6, p3}, Ljava/io/ByteArrayInputStream;-><init>([B)V

    const-string v1, "text/plain"

    const-string v2, "UTF-8"

    move-object v0, p2

    move v3, p0

    move-object v4, p1

    invoke-direct/range {v0 .. v6}, Landroid/webkit/WebResourceResponse;-><init>(Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/util/Map;Ljava/io/InputStream;)V

    return-object p2
.end method

.method static mime(Ljava/lang/String;)Ljava/lang/String;
    .registers 4

    const/16 v0, 0x2e

    invoke-virtual {p0, v0}, Ljava/lang/String;->lastIndexOf(I)I

    move-result v0

    const/4 v1, 0x1

    add-int/2addr v0, v1

    invoke-virtual {p0, v0}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    move-result v0

    const/4 v2, -0x1

    sparse-switch v0, :sswitch_data_ac

    :goto_17
    move v1, v2

    goto/16 :goto_88

    :sswitch_1a
    const-string v0, "woff2"

    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p0

    if-nez p0, :cond_23

    goto :goto_17

    :cond_23
    const/16 v1, 0x9

    goto/16 :goto_88

    :sswitch_27
    const-string v0, "webp"

    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p0

    if-nez p0, :cond_30

    goto :goto_17

    :cond_30
    const/16 v1, 0x8

    goto :goto_88

    :sswitch_33
    const-string v0, "html"

    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p0

    if-nez p0, :cond_3c

    goto :goto_17

    :cond_3c
    const/4 v1, 0x7

    goto :goto_88

    :sswitch_3e
    const-string v0, "txt"

    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p0

    if-nez p0, :cond_47

    goto :goto_17

    :cond_47
    const/4 v1, 0x6

    goto :goto_88

    :sswitch_49
    const-string v0, "png"

    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p0

    if-nez p0, :cond_52

    goto :goto_17

    :cond_52
    const/4 v1, 0x5

    goto :goto_88

    :sswitch_54
    const-string v0, "mp4"

    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p0

    if-nez p0, :cond_5d

    goto :goto_17

    :cond_5d
    const/4 v1, 0x4

    goto :goto_88

    :sswitch_5f
    const-string v0, "mp3"

    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p0

    if-nez p0, :cond_68

    goto :goto_17

    :cond_68
    const/4 v1, 0x3

    goto :goto_88

    :sswitch_6a
    const-string v0, "m4a"

    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p0

    if-nez p0, :cond_73

    goto :goto_17

    :cond_73
    const/4 v1, 0x2

    goto :goto_88

    :sswitch_75
    const-string v0, "jpg"

    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p0

    if-nez p0, :cond_88

    goto :goto_17

    :sswitch_7e
    const-string v0, "js"

    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p0

    if-nez p0, :cond_87

    goto :goto_17

    :cond_87
    const/4 v1, 0x0

    :cond_88
    :goto_88
    packed-switch v1, :pswitch_data_d6

    const-string p0, "application/octet-stream"

    return-object p0

    :pswitch_8e
    const-string p0, "font/woff2"

    return-object p0

    :pswitch_91
    const-string p0, "image/webp"

    return-object p0

    :pswitch_94
    const-string p0, "text/html"

    return-object p0

    :pswitch_97
    const-string p0, "text/plain"

    return-object p0

    :pswitch_9a
    const-string p0, "image/png"

    return-object p0

    :pswitch_9d
    const-string p0, "video/mp4"

    return-object p0

    :pswitch_a0
    const-string p0, "audio/mpeg"

    return-object p0

    :pswitch_a3
    const-string p0, "audio/mp4"

    return-object p0

    :pswitch_a6
    const-string p0, "image/jpeg"

    return-object p0

    :pswitch_a9
    const-string p0, "application/javascript"

    return-object p0

    :sswitch_data_ac
    .sparse-switch
        0xd49 -> :sswitch_7e
        0x19be1 -> :sswitch_75
        0x19fda -> :sswitch_6a
        0x1a6f0 -> :sswitch_5f
        0x1a6f1 -> :sswitch_54
        0x1b229 -> :sswitch_49
        0x1c270 -> :sswitch_3e
        0x3107ab -> :sswitch_33
        0x379f9c -> :sswitch_27
        0x6c0ed9a -> :sswitch_1a
    .end sparse-switch

    :pswitch_data_d6
    .packed-switch 0x0
        :pswitch_a9
        :pswitch_a6
        :pswitch_a3
        :pswitch_a0
        :pswitch_9d
        :pswitch_9a
        :pswitch_97
        :pswitch_94
        :pswitch_91
        :pswitch_8e
    .end packed-switch
.end method

.method static onSite(Landroid/net/Uri;)Z
    .registers 3

    const-string v0, "https"

    invoke-virtual {p0}, Landroid/net/Uri;->getScheme()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_2c

    const-string v0, "novabyteondot.github.io"

    invoke-virtual {p0}, Landroid/net/Uri;->getEncodedAuthority()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_2c

    invoke-virtual {p0}, Landroid/net/Uri;->getEncodedPath()Ljava/lang/String;

    move-result-object v0

    if-eqz v0, :cond_2c

    invoke-virtual {p0}, Landroid/net/Uri;->getEncodedPath()Ljava/lang/String;

    move-result-object p0

    const-string v0, "/FluxGrid/"

    invoke-virtual {p0, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result p0

    if-eqz p0, :cond_2c

    const/4 p0, 0x1

    goto :goto_2d

    :cond_2c
    const/4 p0, 0x0

    :goto_2d
    return p0
.end method

.method static range(Ljava/lang/String;J)[J
    .registers 14

    const/4 v0, 0x0

    const/4 v1, 0x1

    const-wide/16 v2, 0x0

    const/4 v4, 0x2

    const-wide/16 v5, 0x1

    if-nez p0, :cond_11

    sub-long/2addr p1, v5

    new-array p0, v4, [J

    aput-wide v2, p0, v0

    aput-wide p1, p0, v1

    return-object p0

    :cond_11
    sget-object v7, Lio/github/novabyteondot/fluxgrid/LocalGame;->BYTES:Ljava/util/regex/Pattern;

    invoke-virtual {p0}, Ljava/lang/String;->trim()Ljava/lang/String;

    move-result-object p0

    invoke-virtual {v7, p0}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    move-result-object p0

    invoke-virtual {p0}, Ljava/util/regex/Matcher;->matches()Z

    move-result v7

    const/4 v8, 0x0

    if-eqz v7, :cond_61

    cmp-long v7, p1, v2

    if-gtz v7, :cond_27

    goto :goto_61

    :cond_27
    :try_start_27
    invoke-virtual {p0, v1}, Ljava/util/regex/Matcher;->group(I)Ljava/lang/String;

    move-result-object v7

    invoke-virtual {p0, v4}, Ljava/util/regex/Matcher;->group(I)Ljava/lang/String;

    move-result-object p0

    invoke-virtual {v7}, Ljava/lang/String;->isEmpty()Z

    move-result v9

    if-eqz v9, :cond_41

    invoke-static {p0}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    move-result-wide v9

    sub-long v9, p1, v9

    invoke-static {v2, v3, v9, v10}, Ljava/lang/Math;->max(JJ)J

    move-result-wide v2

    :goto_3f
    sub-long/2addr p1, v5

    goto :goto_56

    :cond_41
    invoke-static {v7}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    move-result-wide v2

    invoke-virtual {p0}, Ljava/lang/String;->isEmpty()Z

    move-result v7

    if-eqz v7, :cond_4c

    goto :goto_3f

    :cond_4c
    invoke-static {p0}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    move-result-wide v9

    sub-long/2addr p1, v5

    invoke-static {v9, v10, p1, p2}, Ljava/lang/Math;->min(JJ)J

    move-result-wide p0

    move-wide p1, p0

    :goto_56
    cmp-long p0, v2, p1

    if-gtz p0, :cond_61

    new-array p0, v4, [J

    aput-wide v2, p0, v0

    aput-wide p1, p0, v1
    :try_end_60
    .catch Ljava/lang/NumberFormatException; {:try_start_27 .. :try_end_60} :catch_61

    move-object v8, p0

    :catch_61
    :cond_61
    :goto_61
    return-object v8
.end method


# virtual methods
.method response(Landroid/webkit/WebResourceRequest;)Landroid/webkit/WebResourceResponse;
    .registers 24

    move-object/from16 v1, p0

    invoke-interface/range {p1 .. p1}, Landroid/webkit/WebResourceRequest;->getUrl()Landroid/net/Uri;

    move-result-object v0

    invoke-static {v0}, Lio/github/novabyteondot/fluxgrid/LocalGame;->onSite(Landroid/net/Uri;)Z

    move-result v2

    const/4 v3, 0x0

    const-wide/16 v4, 0x0

    if-nez v2, :cond_37

    invoke-interface/range {p1 .. p1}, Landroid/webkit/WebResourceRequest;->isForMainFrame()Z

    move-result v2

    if-nez v2, :cond_2e

    const-string v2, "https"

    invoke-virtual {v0}, Landroid/net/Uri;->getScheme()Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v2, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v2

    if-eqz v2, :cond_2e

    sget-object v2, Lio/github/novabyteondot/fluxgrid/LocalGame;->API:Ljava/util/Set;

    invoke-virtual {v0}, Landroid/net/Uri;->getEncodedAuthority()Ljava/lang/String;

    move-result-object v0

    invoke-interface {v2, v0}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_2e

    return-object v3

    :cond_2e
    const/16 v0, 0x193

    const-string v2, "Forbidden"

    invoke-static {v0, v2, v4, v5}, Lio/github/novabyteondot/fluxgrid/LocalGame;->error(ILjava/lang/String;J)Landroid/webkit/WebResourceResponse;

    move-result-object v0

    return-object v0

    :cond_37
    invoke-virtual {v0}, Landroid/net/Uri;->getEncodedPath()Ljava/lang/String;

    move-result-object v0

    const/16 v2, 0xa

    invoke-virtual {v0, v2}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/String;->isEmpty()Z

    move-result v2

    const-string v6, "index.html"

    if-eqz v2, :cond_4a

    move-object v0, v6

    :cond_4a
    iget-object v2, v1, Lio/github/novabyteondot/fluxgrid/LocalGame;->sizes:Ljava/util/Map;

    invoke-interface {v2, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/lang/Long;

    const-string v7, "Not Found"

    if-eqz v2, :cond_1a8

    const-string v9, "GET"

    invoke-interface/range {p1 .. p1}, Landroid/webkit/WebResourceRequest;->getMethod()Ljava/lang/String;

    move-result-object v10

    invoke-virtual {v9, v10}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v9

    if-eqz v9, :cond_1a8

    invoke-interface/range {p1 .. p1}, Landroid/webkit/WebResourceRequest;->isForMainFrame()Z

    move-result v9

    if-eqz v9, :cond_70

    invoke-virtual {v6, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v9

    if-nez v9, :cond_70

    goto/16 :goto_1a8

    :cond_70
    invoke-interface/range {p1 .. p1}, Landroid/webkit/WebResourceRequest;->getRequestHeaders()Ljava/util/Map;

    move-result-object v9

    invoke-interface {v9}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    move-result-object v9

    invoke-interface {v9}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object v9

    move-object v10, v3

    :cond_7d
    :goto_7d
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    move-result v11

    if-eqz v11, :cond_9e

    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v11

    check-cast v11, Ljava/util/Map$Entry;

    invoke-interface {v11}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v12

    check-cast v12, Ljava/lang/String;

    const-string v13, "Range"

    invoke-virtual {v13, v12}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    move-result v12

    if-eqz v12, :cond_7d

    invoke-interface {v11}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    move-result-object v10

    check-cast v10, Ljava/lang/String;

    goto :goto_7d

    :cond_9e
    invoke-virtual {v2}, Ljava/lang/Long;->longValue()J

    move-result-wide v11

    invoke-static {v10, v11, v12}, Lio/github/novabyteondot/fluxgrid/LocalGame;->range(Ljava/lang/String;J)[J

    move-result-object v9

    if-nez v9, :cond_b5

    const-string v0, "Range Not Satisfiable"

    invoke-virtual {v2}, Ljava/lang/Long;->longValue()J

    move-result-wide v2

    const/16 v4, 0x1a0

    invoke-static {v4, v0, v2, v3}, Lio/github/novabyteondot/fluxgrid/LocalGame;->error(ILjava/lang/String;J)Landroid/webkit/WebResourceResponse;

    move-result-object v0

    return-object v0

    :cond_b5
    const/4 v11, 0x1

    aget-wide v12, v9, v11

    const/4 v14, 0x0

    aget-wide v15, v9, v14

    sub-long/2addr v12, v15

    const-wide/16 v15, 0x1

    add-long/2addr v12, v15

    if-eqz v10, :cond_c3

    move v10, v11

    goto :goto_c4

    :cond_c3
    move v10, v14

    :goto_c4
    new-instance v15, Ljava/util/HashMap;

    invoke-direct {v15}, Ljava/util/HashMap;-><init>()V

    const-string v3, "Content-Length"

    invoke-static {v12, v13}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    move-result-object v8

    invoke-interface {v15, v3, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    const-string v3, "Accept-Ranges"

    const-string v8, "bytes"

    invoke-interface {v15, v3, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    const-string v3, "X-Content-Type-Options"

    const-string v8, "nosniff"

    invoke-interface {v15, v3, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    const-string v3, "Referrer-Policy"

    const-string v8, "no-referrer"

    invoke-interface {v15, v3, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    invoke-virtual {v0, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v3

    if-eqz v3, :cond_fb

    const-string v3, "Cache-Control"

    const-string v6, "no-store"

    invoke-interface {v15, v3, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    const-string v3, "Content-Security-Policy"

    const-string v6, "default-src \'none\'; script-src \'self\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data: blob:; font-src \'self\' data:; media-src \'self\' data: blob:; connect-src \'self\' https://feldjydtilxlcpzzcfyd.supabase.co https://api.mainnet-beta.solana.com https://solana-rpc.publicnode.com https://mainnet.helius-rpc.com; base-uri \'none\'; form-action \'none\'; object-src \'none\'; frame-ancestors \'none\'"

    invoke-interface {v15, v3, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    :cond_fb
    if-eqz v10, :cond_124

    new-instance v3, Ljava/lang/StringBuilder;

    const-string v6, "bytes "

    invoke-direct {v3, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    aget-wide v4, v9, v14

    invoke-virtual {v3, v4, v5}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    const-string v4, "-"

    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    aget-wide v4, v9, v11

    invoke-virtual {v3, v4, v5}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    const-string v4, "/"

    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    const-string v3, "Content-Range"

    invoke-interface {v15, v3, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    :cond_124
    invoke-static {v0}, Lio/github/novabyteondot/fluxgrid/LocalGame;->mime(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    const-string v3, "text/"

    invoke-virtual {v2, v3}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v3

    if-nez v3, :cond_13c

    const-string v3, ".js"

    invoke-virtual {v0, v3}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v3

    if-eqz v3, :cond_139

    goto :goto_13c

    :cond_139
    const/16 v17, 0x0

    goto :goto_140

    :cond_13c
    :goto_13c
    const-string v3, "UTF-8"

    move-object/from16 v17, v3

    :goto_140
    :try_start_140
    iget-object v3, v1, Lio/github/novabyteondot/fluxgrid/LocalGame;->assets:Landroid/content/res/AssetManager;

    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    const-string v5, "game/"

    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v3, v0, v11}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;I)Ljava/io/InputStream;

    move-result-object v3
    :try_end_157
    .catch Ljava/io/IOException; {:try_start_140 .. :try_end_157} :catch_19f

    :try_start_157
    aget-wide v4, v9, v14

    :goto_159
    const-wide/16 v8, 0x0

    cmp-long v0, v4, v8

    if-lez v0, :cond_170

    invoke-virtual {v3, v4, v5}, Ljava/io/InputStream;->skip(J)J

    move-result-wide v18

    cmp-long v0, v18, v8

    if-lez v0, :cond_16a

    sub-long v4, v4, v18

    goto :goto_159

    :cond_16a
    new-instance v0, Ljava/io/EOFException;

    invoke-direct {v0}, Ljava/io/EOFException;-><init>()V

    throw v0
    :try_end_170
    .catch Ljava/io/IOException; {:try_start_157 .. :try_end_170} :catch_19a

    :cond_170
    :try_start_170
    new-instance v0, Landroid/webkit/WebResourceResponse;

    if-eqz v10, :cond_177

    const/16 v4, 0xce

    goto :goto_179

    :cond_177
    const/16 v4, 0xc8

    :goto_179
    move/from16 v18, v4

    if-eqz v10, :cond_180

    const-string v4, "Partial Content"

    goto :goto_182

    :cond_180
    const-string v4, "OK"

    :goto_182
    move-object/from16 v19, v4

    if-eqz v10, :cond_18e

    new-instance v4, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;

    invoke-direct {v4, v3, v12, v13}, Lio/github/novabyteondot/fluxgrid/LocalGame$Bounded;-><init>(Ljava/io/InputStream;J)V

    move-object/from16 v21, v4

    goto :goto_190

    :cond_18e
    move-object/from16 v21, v3

    :goto_190
    move-object v3, v15

    move-object v15, v0

    move-object/from16 v16, v2

    move-object/from16 v20, v3

    invoke-direct/range {v15 .. v21}, Landroid/webkit/WebResourceResponse;-><init>(Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/util/Map;Ljava/io/InputStream;)V

    return-object v0

    :catch_19a
    move-exception v0

    invoke-virtual {v3}, Ljava/io/InputStream;->close()V

    throw v0
    :try_end_19f
    .catch Ljava/io/IOException; {:try_start_170 .. :try_end_19f} :catch_19f

    :catch_19f
    const/16 v2, 0x194

    const-wide/16 v3, 0x0

    invoke-static {v2, v7, v3, v4}, Lio/github/novabyteondot/fluxgrid/LocalGame;->error(ILjava/lang/String;J)Landroid/webkit/WebResourceResponse;

    move-result-object v0

    return-object v0

    :cond_1a8
    :goto_1a8
    move-wide v3, v4

    const/16 v2, 0x194

    invoke-static {v2, v7, v3, v4}, Lio/github/novabyteondot/fluxgrid/LocalGame;->error(ILjava/lang/String;J)Landroid/webkit/WebResourceResponse;

    move-result-object v0

    return-object v0
.end method
