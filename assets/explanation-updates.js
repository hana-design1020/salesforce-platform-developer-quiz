// Explanation-only overrides, keyed by the immutable question ID.
window.studyExplanationUpdates = {
  "1": {
    "lesson": {
      "why": "この設問の「90日以上」は、90日前ちょうどを含む境界です。外側の for で1件を取り出し、その取引先の最終更新日時を内側の if で基準日時と比較します。",
      "example": "最終更新が91日前と90日前なら対象、89日前なら対象外です。DB保存が必要な処理なら対象を集めてループの外で一括DMLします。before トリガーの Trigger.new 自体を書き換える場合は追加DML不要です。",
      "options": [
        {
          "reason": "各レコードを回す点は合いますが、switch の when は範囲比較を書くための条件式ではありません。"
        },
        {
          "reason": "外側に一つだけ条件判定を置くと、取引先ごとの最終更新日を条件にできません。"
        },
        {
          "reason": "外側の switch で先に分けても、ループ内で各レコードの経過日数を判定する構成にはなりません。"
        },
        {
          "reason": "1件を取り出した時点でそのレコードの値を比較できます。"
        }
      ],
      "reading": [
        {
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html",
          "label": "Apex のループと条件分岐"
        }
      ]
    }
  },
  "6": {
    "lesson": {
      "primer": "波括弧で囲まれた処理のまとまりがブロックです。変数のスコープは、宣言した地点から、その変数を使える範囲のことです。",
      "why": "親と子では親の変数が子にも見えるため、重複する名前は宣言できません。互いに親子でないブロックなら、名前が衝突しません。",
      "example": "if と else の内側で別々に Integer count を宣言できます。一方、if の外で count を宣言済みなら、if の内側からその変数を参照し、同名で宣言し直しません。",
      "options": [
        {
          "reason": "親のローカル変数が子ブロックの宣言位置でも有効なら、同じ名前を宣言できません。"
        },
        {
          "reason": "Apex はブロック内の途中で宣言でき、宣言位置より前にはその変数を使えません。"
        },
        {
          "reason": "独立した兄弟ブロックでは互いのローカル変数が見えないので、同じ名前を使えます。"
        },
        {
          "reason": "null は入っている値です。宣言の範囲に影響しません。"
        },
        {
          "reason": "static はメンバーをインスタンスではなくクラスに属させます。null でブロックのスコープに変わることはありません。"
        }
      ],
      "reading": [
        {
          "label": "Apex の変数とスコープ",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-variables.html"
        }
      ]
    }
  },
  "10": {
    "lesson": {
      "primer": "Boolean は真偽を持つプリミティブ型です。型の分類と、どの型を共通の基底型に持つかは別の話です。",
      "why": "Apex ではプリミティブ型も Object を共通の基底型として扱えます。Boolean は enum や String の一種ではありません。",
      "example": "Object value = true; のように真偽値を Object として保持できます。実際に Boolean として演算する側では型を明示します。",
      "options": [
        {
          "reason": "Enum は定義した定数の集合を表す別の型です。"
        },
        {
          "reason": "プリミティブ型に共通する基底型です。"
        },
        {
          "reason": "String は文字列の型です。true と文字列の「true」は別物です。"
        },
        {
          "reason": "class は型を定義するキーワードで、ここで指定する基底型の名前ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce Developers: Object とコレクション",
          "href": "https://developer.salesforce.com/blogs/2021/10/mastering-apex-collections"
        }
      ]
    }
  },
  "12": {
    "lesson": {
      "primer": "この問題は、上から順にどの行まで実行できるかを追うと判断できます。try で例外が起きると、残りの行に進まず対応する catch に移ります。",
      "why": "最初に失敗するのは a.Name です。Account a は宣言だけなので null。まだ実体のない Account から Name を読み取ろうとして NullPointerException になります。",
      "example": "a を new Account() で初期化したと仮定すると、a.Name を読む行は通れますが、次は初期化されていない nameList に対する add で失敗します。元のコードではその行には到達しません。",
      "options": [
        {
          "reason": "例外は専用の catch で捕捉され、そこにある System.debug が呼び出されます。"
        },
        {
          "reason": "先に NullPointerException 専用の catch に一致するため、汎用の catch には進みません。"
        },
        {
          "reason": "リストを操作する行には到達しません。また null のリスト参照とリストの添字エラーは別物です。"
        },
        {
          "reason": "null の a から Name を読んだ時点で、対応する catch のメッセージが出ます。"
        }
      ],
      "reading": [
        {
          "label": "Apex の初期値と null 参照",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-variables.html"
        }
      ]
    }
  },
  "14": {
    "lesson": {
      "why": "外側の SOQL は取引先を取得し、括弧内のサブクエリはその取引先の子を取得します。親の WHERE に一致するため、子が0件でも親は結果に残ります。",
      "example": "accounts.size() は1、accounts[0].Contacts.size() は0です。もし親も条件に一致しなければ、accounts 自体が空で、accounts[0] を読めないという別の話になります。",
      "options": [
        {
          "reason": "条件に合う取引先が1件あり、List<Account> に受けているため、子0件を理由に QueryException は発生しません。"
        },
        {
          "reason": "親1件を取得でき、SELECT 済みの Contacts は要素が0件のリストです。"
        },
        {
          "reason": "子の取得結果が0件であることは、子リストが null であることとは違います。"
        },
        {
          "reason": "Contacts は標準の子リレーション名で、ここではサブクエリに指定されています。"
        }
      ],
      "reading": [
        {
          "href": "https://trailhead.salesforce.com/content/learn/modules/soql-for-admins/create-relationship-queries-with-standard-objects",
          "label": "Trailhead: 親から子へのリレーションクエリ"
        }
      ]
    }
  },
  "17": {
    "lesson": {
      "primer": "選択画面では複数の値を選べても、Apex が sObject の項目として受け取る形は、1つの文字列です。",
      "why": "複数選択リストの値は、選択値をセミコロンでつないだ String として読み取ります。List や Set が必要なら呼び出し側で変換します。",
      "example": "東京と大阪を選んだ場合の例は 東京;大阪 です。未選択で値が null の場合を先に扱い、分割した値を一つずつ照合します。",
      "options": [
        {
          "reason": "String ですが区切りはカンマではありません。"
        },
        {
          "reason": "重複のない集合が必要なら変換後に Set を作ります。項目の直接の型ではありません。"
        },
        {
          "reason": "分割すると List として扱えますが、項目から直接返る型ではありません。"
        },
        {
          "reason": "選択値をセミコロンで区切る String です。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce オブジェクト参照: 項目型",
          "href": "https://developer.salesforce.com/docs/platform/object-reference/guide/field-types.html"
        }
      ]
    }
  },
  "20": {
    "lesson": {
      "why": "親と子の件数を別々に考えます。取引先は条件に一致するので1件。内側で取得した Contacts にはその親に属する担当者がいないので0件です。",
      "example": "Contacts のループは0回になります。サブクエリを書かずに未取得の子リレーションを参照するケースと、取得済みだが子が0件のケースは別です。",
      "options": [
        {
          "reason": "条件に合う取引先が1件あり、List<Account> に受けているため、子0件を理由に QueryException は発生しません。"
        },
        {
          "reason": "親1件を取得でき、SELECT 済みの Contacts は要素が0件のリストです。"
        },
        {
          "reason": "子の取得結果が0件であることは、子リストが null であることとは違います。"
        },
        {
          "reason": "Contacts は標準の子リレーション名で、ここではサブクエリに指定されています。"
        }
      ],
      "reading": [
        {
          "href": "https://trailhead.salesforce.com/content/learn/modules/soql-for-admins/create-relationship-queries-with-standard-objects",
          "label": "Trailhead: 親から子へのリレーションクエリ"
        }
      ]
    }
  },
  "27": {
    "lesson": {
      "primer": "「新規作成」と「保存処理中に起きる追加更新」を分けて数えます。登録時のトリガーと更新時のトリガーは別です。",
      "why": "新規作成の時点では before update は対象外です。その後、旧 Workflow の項目更新が値を 0 → 1 にし、その追加更新で before update が一度動いて 1 → 2 になります。",
      "example": "「ワークフロールールを再評価しない」は、Workflow を繰り返し評価しない設定です。Workflow による項目更新で更新トリガーが実行されるかどうかとは別です。",
      "options": [
        {
          "reason": "Workflow と更新トリガーが何度も回る前提ですが、設問には追加の自動化や再評価がありません。"
        },
        {
          "reason": "初回の挿入でも before update が動くと数えすぎです。"
        },
        {
          "reason": "Workflow の項目更新だけを数え、続く before update を見落としています。"
        },
        {
          "reason": "Workflow で1回、追加更新の before update で1回。初期値0から2です。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce の保存処理順",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html"
        }
      ]
    }
  },
  "31": {
    "lesson": {
      "why": "フローの［アクション］から呼べる形で Apex メソッドを公開するには、public または global の static メソッドを @InvocableMethod で定義します。",
      "example": "一括更新では複数の入力がまとまって渡る場合があります。入力の一覧からIDを集め、SOQLとDMLは可能な限りまとめます。保存前フローを意味する場合はアクションを置けないため、保存後のアクションが可能な経路が前提です。",
      "options": [
        {
          "reason": "メソッドを Flow Builder の Apex アクションとして利用できるようにするアノテーションです。"
        },
        {
          "reason": "Visualforce の JavaScript Remoting 用で、Flow Builder に公開する指定ではありません。"
        },
        {
          "reason": "Apex の非同期実行を指定するもので、フロー用のアクション公開とは別です。"
        },
        {
          "reason": "正しい表記は @AuraEnabled。Lightning コンポーネント向けで、この用途ではありません。"
        }
      ],
      "reading": [
        {
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-invocablemethod.html",
          "label": "Salesforce: InvocableMethod"
        }
      ]
    }
  },
  "37": {
    "lesson": {
      "primer": "Batch Apex はレコードを小分けにして execute に渡します。制限を数える単位は、ループの1周でもジョブ全体でもなく、各 execute のトランザクションです。",
      "why": "execute の呼び出しごとに新しいガバナ制限の枠で処理されます。一部の制限は同期実行より大きい一方、非同期でも上限は残ります。",
      "example": "500件を200件ずつ渡すなら、execute は200件・200件・100件の3回です。1回目の execute が消費したSOQL回数は、2回目に持ち越されません。同じ execute の中では消費が積み上がります。",
      "options": [
        {
          "reason": "ここでの反復は、execute を呼ぶ処理単位のことです。その中の for ループ1周ごとではありません。"
        },
        {
          "reason": "コンストラクター呼び出し自体は、ガバナ制限がリセットされる境界ではありません。"
        },
        {
          "reason": "非同期のトランザクションでは同期より上限が高い項目があります。すべての制限が高くなるわけではありません。"
        },
        {
          "reason": "制限枠を超えれば各 execute が失敗し得ます。非同期は無制限ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Trailhead: Batch Apex の実行単位",
          "href": "https://trailhead.salesforce.com/content/learn/modules/asynchronous_apex/async_apex_batch"
        }
      ]
    }
  },
  "40": {
    "lesson": {
      "why": "優先するのは静的SOQLのバインドです。検索条件の値をクエリの構造から分離します。元の選択肢のメソッド名は省略表記で、正式名は String.escapeSingleQuotes() です。これは引用符で囲む文字列値に限った対策で、クエリ全体を安全にするものではありません。",
      "example": "姓を LIKE に渡すなら、検索パターンを Apex 側で値として用意し、条件は WHERE LastName LIKE :pattern のように固定します。項目名・並び順を動的指定する場合は許可リストを別に設けます。",
      "options": [
        {
          "reason": "共有や読み取り専用は権限や処理の性質の設定です。入力値とSOQLの構造を分離しません。"
        },
        {
          "reason": "引用符付き文字列を組み立てざるを得ない場合の限定的な対策です。正式なメソッド名は複数形です。"
        },
        {
          "reason": "入力をバインドして検索条件の値として渡すと、クエリの構造と分離できます。"
        },
        {
          "reason": "特殊文字を一律に削ると正当な氏名も変わります。この選択肢は許可する文法や値の範囲が定義されていません。"
        }
      ],
      "reading": [
        {
          "href": "https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-guest-users-soql-injection.html",
          "label": "Salesforce Developers: SOQLインジェクション防止"
        }
      ]
    }
  },
  "41": {
    "lesson": {
      "why": "画面を表示する前に、画面フローが Apex アクションを呼び、Apex が注文システムに問い合せ、返った結果をフローの画面で使います。アノテーションの正式名は @InvocableMethod です。",
      "example": "たとえば注文番号と日付を出力として返し、画面がその一覧を受け取ります。HTTPコールアウトとして定義する場合は callout=true の指定や Named Credential の接続設定を確認し、0件と通信エラーは別に扱います。",
      "options": [
        {
          "reason": "外部への通知であり、画面がその場で注文一覧の応答を受け取る用途に合いません。"
        },
        {
          "reason": "フローが直接呼べる Apex アクションを公開できます。"
        },
        {
          "reason": "Apex REST クラスは外部から Salesforce へアクセスさせる入口です。この問いの呼び出し方向は逆です。"
        },
        {
          "reason": "コントローラーだけでは Flow Builder のアクションとして公開されません。"
        }
      ],
      "reading": [
        {
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-invocablemethod.html",
          "label": "Salesforce: InvocableMethod と外部呼び出し"
        }
      ]
    }
  },
  "44": {
    "lesson": {
      "why": "Set は値そのものを重複なく保持します。順番や添字が必要なら List、キーで値を引くなら Map と使い分けます。",
      "example": "同じ取引先IDが取引先責任者3件から得られても、Set<Id> の中では1個です。関連取引先をまとめて問い合わせるための ID 集めに使えます。",
      "options": [
        {
          "reason": "sObject はレコード1件の項目と値を表し、コレクションではありません。"
        },
        {
          "reason": "同じ要素を追加しても重複せず、添字での取り出しを前提としません。"
        },
        {
          "reason": "Enum は定義済みの定数を表す型で、処理中に集めた値の集合ではありません。"
        },
        {
          "reason": "List は順序を持ち、同じ要素を複数回入れられます。"
        }
      ],
      "reading": [
        {
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-sets.html",
          "label": "Apex の Set"
        }
      ]
    }
  },
  "47": {
    "lesson": {
      "primer": "設問は、設定画面で作った項目を sObject から Apex で読むときの型を聞いています。Apex 内で任意に宣言する変数の型とは区別します。",
      "why": "数値項目は Decimal、日付/時間は Datetime、チェックボックスは Boolean です。テキストエリアは、複数行でも一つの String です。",
      "example": "小数桁を0に設定したカスタム数値項目でも、見た目が整数だから Integer になるわけではありません。標準項目に Integer の項目があることとは別に覚えます。",
      "options": [
        {
          "reason": "改行があってもテキストエリアは一つの文字列です。行の一覧が必要なら別途分割します。"
        },
        {
          "reason": "設定で作る数値項目は Apex で Decimal として扱います。"
        },
        {
          "reason": "整数表示は項目の設定です。カスタム数値項目の Apex 型が Integer に変わるわけではありません。"
        },
        {
          "reason": "日付と時刻の両方を持つのは Datetime です。日付だけの Date とは別です。"
        },
        {
          "reason": "チェックのオン／オフに対応するのは Boolean です。"
        }
      ],
      "reading": [
        {
          "label": "Apex の基本データ型",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html"
        }
      ]
    }
  },
  "49": {
    "lesson": {
      "primer": "SOSL は一つの検索語で、取引先責任者とユーザーのような複数種類のレコードを検索できます。探す場所と返す項目は別に書きます。",
      "why": "FIND には検索語、IN EMAIL FIELDS には検索対象のフィールド群、RETURNING には結果を返すオブジェクトと項目を指定します。",
      "example": "開発者コンソールの Query Editor では FIND の語を波括弧で囲みます。Apex に組み込むインライン SOSL は検索式の書き方が異なります。アドレスの完全一致が必須なら RETURNING の条件や取得後の比較で明示します。",
      "options": [
        {
          "reason": "FIND は SOQL の WHERE のような項目比較式ではありません。IN でオブジェクト名を指定する構文でもありません。"
        },
        {
          "reason": "メール項目を検索対象とし、Contact と User の両方について Email を返す指定になっています。"
        },
        {
          "reason": "検索語は FIND の直後に置きます。FOR を使うこの形式は SOSL の構文ではありません。"
        },
        {
          "reason": "RETURNING の指定は近いですが、FIND 内の項目比較式は正しい検索語の指定ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Trailhead: SOSL の構文と検索範囲",
          "href": "https://trailhead.salesforce.com/content/learn/modules/apex_database/apex_database_sosl"
        }
      ]
    }
  },
  "52": {
    "lesson": {
      "primer": "Batch Apex はレコードを小分けにして execute に渡します。制限を数える単位は、ループの1周でもジョブ全体でもなく、各 execute のトランザクションです。",
      "why": "execute の呼び出しごとに新しいガバナ制限の枠で処理されます。一部の制限は同期実行より大きい一方、非同期でも上限は残ります。",
      "example": "1,000件を200件ずつ処理すると execute は5回です。1回あたりの上限と、1回の execute 内で複数件を集約して処理する設計は、両方が必要です。",
      "options": [
        {
          "reason": "ここでの反復は、execute を呼ぶ処理単位のことです。その中の for ループ1周ごとではありません。"
        },
        {
          "reason": "コンストラクター呼び出し自体は、ガバナ制限がリセットされる境界ではありません。"
        },
        {
          "reason": "非同期のトランザクションでは同期より上限が高い項目があります。すべての制限が高くなるわけではありません。"
        },
        {
          "reason": "制限枠を超えれば各 execute が失敗し得ます。非同期は無制限ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Trailhead: Batch Apex の実行単位",
          "href": "https://trailhead.salesforce.com/content/learn/modules/asynchronous_apex/async_apex_batch"
        }
      ]
    }
  },
  "5": {
    "link": "https://developer.salesforce.com/blogs/2021/05/working-with-picklists-in-apex-and-lightning-web-components",
    "lesson": {
      "primer": "ケースのレコードタイプと状況の候補は、保存済みケースの一覧ではなく設定情報です。オブジェクトの Describe と項目の Describe を使い分けます。",
      "options": [
        {
          "reason": "Case.Status の項目定義から候補を取得します。非有効値の除外には各候補の isActive() を見ます。"
        },
        {
          "reason": "Case の定義からレコードタイプを取得します。実行ユーザーが使える候補に絞る場合は RecordTypeInfo.isAvailable() を確認します。"
        },
        {
          "reason": "保存済みケースだけを調べても、一度も選ばれていないレコードタイプは取得できません。"
        },
        {
          "reason": "ケースのクエリでは実際に保存済みの状況だけが返り、候補定義にはなりません。"
        }
      ],
      "example": "たとえば特定のケースレコードタイプで使える状況だけを表示する場合、項目の Dynamic Apex Describe はレコードタイプ別に絞りません。ケースのサポートプロセスとレコードタイプに基づく候補は UI API の record-type-scoped picklist values などで取得します。"
    }
  },
  "7": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/data_modeling/object_relationships",
    "lesson": {
      "primer": "関連づけそのものに日付と費用があるので、機械でも建設作業でもなく、割り当てを保存する第3のオブジェクトが必要です。",
      "options": [
        {
          "reason": "作業側の単一参照欄では、同じ作業に機械を複数割り当てられません。"
        },
        {
          "reason": "機械側の単一参照欄では、同じ機械を複数の作業に割り当てられません。"
        },
        {
          "reason": "割り当てを連結レコードとして保存し、作業と機械を両方親にします。日付と費用は連結レコードの項目です。"
        },
        {
          "reason": "機械側の主従関係も一対多なので、1台を異なる作業に割り当てるモデルになりません。"
        }
      ],
      "example": "クレーンAを工事Xに月曜・6万円、工事Yに火曜・8万円で割り当てるなら、機械は1件、割り当ては2件です。"
    }
  },
  "9": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/data_modeling/object_relationships",
    "lesson": {
      "primer": "契約を独立した所有者と共有設定で管理できることが条件です。参照関係でも中間レコードを使って多対多を表現できます。",
      "options": [
        {
          "reason": "映画を主レコードにすると、契約の所有権・共有は映画側に依存します。"
        },
        {
          "reason": "俳優を主レコードにすると、契約側で独立して共有できません。"
        },
        {
          "reason": "両方を主従にした場合も、契約の独立した所有者を持つという要件を満たしません。"
        },
        {
          "reason": "2本の参照関係なら契約の所有者と共有を独立して設定できます。"
        }
      ],
      "example": "契約を閲覧できることは関連する映画・俳優レコードを閲覧できることとは別です。必要な情報は権限を設計して表示します。"
    }
  },
  "13": {
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html",
    "lesson": {
      "primer": "外部IDは連携元が発行した識別子をSalesforceに持つための項目です。Salesforceが発行するレコードIDとは別です。",
      "options": [
        {
          "reason": "インポート時に親の外部IDで既存の親を特定して関係を作れます。"
        },
        {
          "reason": "外部IDを設定しても、別環境のSalesforceレコードIDを指定して挿入する仕組みにはなりません。"
        },
        {
          "reason": "何のオブジェクトかを識別する用途ではありません。Apexで既存のレコードIDの型を調べるなら Id.getSObjectType() などを使います。"
        },
        {
          "reason": "upsert に照合項目として渡せば、一致1件は更新、一致0件は作成、複数一致はエラーです。"
        }
      ],
      "example": "顧客コード C100 を取引先の外部IDにして、注文取込時に C100 の取引先と関連づけます。重複そのものを防ぐには同じ項目の「ユニーク」も設定します。"
    }
  },
  "19": {
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html",
    "lesson": {
      "primer": "外部IDは連携元が発行した識別子をSalesforceに持つための項目です。Salesforceが発行するレコードIDとは別です。",
      "options": [
        {
          "reason": "インポート時に親の外部IDで既存の親を特定して関係を作れます。"
        },
        {
          "reason": "外部IDを設定しても、別環境のSalesforceレコードIDを指定して挿入する仕組みにはなりません。"
        },
        {
          "reason": "何のオブジェクトかを識別する用途ではありません。Apexで既存のレコードIDの型を調べるなら Id.getSObjectType() などを使います。"
        },
        {
          "reason": "upsert に照合項目として渡せば、一致1件は更新、一致0件は作成、複数一致はエラーです。"
        }
      ],
      "example": "顧客コード C100 を取引先の外部IDにして、注文取込時に C100 の取引先と関連づけます。重複そのものを防ぐには同じ項目の「ユニーク」も設定します。"
    }
  },
  "45": {
    "link": "https://devcenter.heroku.com/articles/language-support-policy",
    "lesson": {
      "primer": "ここは Salesforce Core 上の Apex ではなく、Heroku のランタイム選択の問題です。",
      "options": [
        {
          "reason": "アプリの設定を記述するファイルであり、これだけでは言語を実行する環境は提供しません。"
        },
        {
          "reason": "対応する Heroku 環境でコンテナーを使う場合、必要な言語のランタイムをイメージに入れられます。"
        },
        {
          "reason": "適切なカスタム Buildpack を用意し、依存関係の取得やビルドの手順を定義できます。"
        },
        {
          "reason": "自動証明書管理（ACM）は TLS 証明書の管理であり、言語のランタイムではありません。"
        }
      ],
      "example": "Docker のコンテナーデプロイや使える Buildpack の方式は、Heroku の世代（Cedar/Fir）とデプロイ手順を確認します。"
    }
  },
  "57": {
    "link": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-polymorph-keys.html",
    "lesson": {
      "primer": "「多態的」なのは、1つの項目に入る参照IDのオブジェクト型が1種類に固定されないことです。",
      "options": [
        {
          "reason": "取引先の ParentId は別の取引先を参照します。取引先以外の型には切り替わりません。"
        },
        {
          "reason": "LeadId と ContactId はそれぞれ別の項目で、各項目の参照先は固定です。"
        },
        {
          "reason": "通常のカスタム参照項目を1つ作って、取引先とキャンペーンのどちらも指せるようにはできません。"
        },
        {
          "reason": "Event の WhatId は1つの項目で取引先や商談などを参照できます。原文の Whatld は WhatId を指します。"
        }
      ],
      "example": "同じ WhatId が会議Aでは取引先、会議Bでは商談を指すことが多態的という意味です。"
    }
  },
  "61": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/roll_up_summary_fields",
    "lesson": {
      "primer": "全てそろってから出荷できるため、明細の日付のうち「最も遅い日」を注文に出します。",
      "options": [
        {
          "reason": "CEILING は数値の丸めで、複数明細の日付を集計しません。"
        },
        {
          "reason": "COUNT は明細の件数を数えます。最も遅い日付は返しません。"
        },
        {
          "reason": "明細ごとに数式を作っても、注文側で複数明細を集計する仕組みにはなりません。"
        },
        {
          "reason": "注文側の積み上げ集計で明細の日付の MAX を求めます。設問の明細・注文が主従関係であることが前提です。"
        }
      ],
      "example": "10/4、10/9、10/6 に入荷する3明細なら、全部そろう最初の日は10/9です。空欄の予定日を許す場合、別途「日付未定の明細がないか」の判定も要ります。"
    }
  },
  "63": {
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html",
    "lesson": {
      "primer": "欲しいのは注文を別レコードと関連づける項目ではなく、同じ注文を再取込したときに見つけるための照合キーです。",
      "options": [
        {
          "reason": "他レコードとの関連付けの仕組みで、注文番号を照合キーにする指定ではありません。"
        },
        {
          "reason": "外部IDは連携時の照合に使え、ユニークは同じ番号の重複保存を防ぎます。"
        },
        {
          "reason": "参照関係は他のレコードを指すもので、注文自体を外部番号で識別しません。"
        },
        {
          "reason": "間接参照は外部オブジェクトの子をSalesforce側の親と結びつける場合の機能です。"
        }
      ],
      "example": "最初に注文番号 WEB-001 を受け取ったら作成し、同じ番号を再受信したら upsert で同じ注文を更新します。"
    }
  },
  "73": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/platform_dev_basics/platform_dev_basics_intro",
    "lesson": {
      "primer": "標準機能の範囲で要件を満たせるなら、設定によって独自コードの量と保守の負担を減らせます。",
      "options": [
        {
          "reason": "宣言型機能の実行基盤はSalesforceのリリースで更新されます。設定内容が自動で新要件に合わせて書き換わるという意味ではありません。"
        },
        {
          "reason": "独自コードがない分、一般的にコード修正や互換性維持の負担を減らせます。複雑な設定まで常に簡単とは限りません。"
        },
        {
          "reason": "設定を作っても、Apexのテストクラスが自動生成されるわけではありません。"
        },
        {
          "reason": "フローで入力不備やDML失敗が起こるなど、宣言型機能でも実行時エラーはあり得ます。"
        }
      ],
      "example": "要件が標準の入力規則で済むなら、同じ判定のためだけにApexトリガーを保守する必要はありません。ただし変更・リリース後の確認は必要です。"
    }
  },
  "76": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/large-data-volumes/load-your-data",
    "lesson": {
      "primer": "Bulk API は取り込み方式、組織のストレージは保存容量です。処理を効率化しても容量が増えるわけではありません。",
      "options": [
        {
          "reason": "Bulk API は大規模な取り込みに向いていますが、組織の容量制限は適用されます。"
        },
        {
          "reason": "APIの種類を変えても、保存容量の制限は回避できません。"
        },
        {
          "reason": "Developer と Developer Pro は別の Sandbox 種別で、使えるデータ容量が異なります。"
        },
        {
          "reason": "データインポートウィザードは Salesforce の画面で使います。外部クライアントの Data Loader と区別します。"
        }
      ],
      "example": "大きなCSVを非同期ジョブで処理できても、保存先 Sandbox の残り容量が不足すれば、全件が保存されるとは限りません。",
      "reading": [
        {
          "label": "Sandboxの種別と容量",
          "href": "https://help.salesforce.com/s/articleView?id=data_sandbox_environments.htm&language=en_US&type=0"
        },
        {
          "label": "大量データの取り込み",
          "href": "https://trailhead.salesforce.com/content/learn/modules/large-data-volumes/load-your-data"
        }
      ]
    }
  },
  "79": {
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-limits.html",
    "lesson": {
      "primer": "共有基盤のガバナ制限は、消費量を調べることと、処理構造で消費を抑えることに分けて考えます。",
      "options": [
        {
          "reason": "不要な項目まで読み込むとメモリを使います。処理に必要な列だけ取得します。"
        },
        {
          "reason": "Limits の get 系で現在値、getLimit 系で上限を比較できます。監視自体はリソース消費を減らしません。"
        },
        {
          "reason": "SOQL for ループなら結果を内部で分割して扱えるので、全結果を同時にリストで保持するよりヒープを抑えられます。"
        },
        {
          "reason": "変数に大量データを保つとヒープの使用量が増えます。変数化そのものは制限対策になりません。"
        }
      ],
      "example": "行数上限内でも一度に保持する結果が大きいとヒープが問題になります。SOQL for ループもクエリ行数やDMLの上限を無効にするわけではありません。"
    }
  },
  "84": {
    "link": "https://devcenter.heroku.com/articles/language-support-policy",
    "lesson": {
      "primer": "ここは Salesforce Core 上の Apex ではなく、Heroku のランタイム選択の問題です。",
      "options": [
        {
          "reason": "アプリの設定を記述するファイルであり、これだけでは言語を実行する環境は提供しません。"
        },
        {
          "reason": "対応する Heroku 環境でコンテナーを使う場合、必要な言語のランタイムをイメージに入れられます。"
        },
        {
          "reason": "適切なカスタム Buildpack を用意し、依存関係の取得やビルドの手順を定義できます。"
        },
        {
          "reason": "自動証明書管理（ACM）は TLS 証明書の管理であり、言語のランタイムではありません。"
        }
      ],
      "example": "Docker のコンテナーデプロイや使える Buildpack の方式は、Heroku の世代（Cedar/Fir）とデプロイ手順を確認します。"
    }
  },
  "86": {
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-fields-describe.html",
    "lesson": {
      "primer": "Salesforceで設定する項目型と、その値をApexで扱う変数型を対応させます。",
      "options": [
        {
          "reason": "TextArea の入力は、改行を含められる1つの String です。行数分の List<String> にはなりません。"
        },
        {
          "reason": "設定画面で作る一般的な Number 項目の Apex 型は Decimal です。小数桁0のカスタム数値項目も、Integer型の変数と同じではありません。"
        },
        {
          "reason": "Apex の Integer は整数の変数ですが、一般的なカスタム Number 項目のマッピングとしては選びません。"
        },
        {
          "reason": "日付と時刻の両方を持つ項目は Datetime です。日付だけの Date と区別します。"
        },
        {
          "reason": "チェックボックスは true または false の Boolean です。"
        }
      ],
      "example": "テキストエリアに「A↵B」と入れても1個の文字列です。一方、数値欄の小数桁が0でも項目の型は変わりません。"
    }
  },
  "94": {
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-sobject-describe.html",
    "lesson": {
      "primer": "DescribeSObjectResult はオブジェクトの設定・権限を返し、指定のAccount1件を編集できるかまでは答えません。",
      "options": [
        {
          "reason": "DescribeSObjectResult にこの名前のメソッドはありません。"
        },
        {
          "reason": "DescribeSObjectResult にこの名前のメソッドはありません。"
        },
        {
          "reason": "isUpdateable() は現在のユーザーのオブジェクト更新権限を確認します。"
        },
        {
          "reason": "編集という意味は近いですが、APIメソッド名は isUpdateable() です。"
        }
      ],
      "example": "取引先を編集できるプロファイルでも、他人所有の非公開の取引先を更新できるとは限りません。項目レベルの更新権限も別です。"
    }
  },
  "96": {
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-security-sharing-chapter.html",
    "lesson": {
      "primer": "手動共有の行を調べる問題です。ユーザーが結果としてアクセス可能かどうかを調べる問題とは区別します。",
      "options": [
        {
          "reason": "プロファイルは基本権限を設定します。個別の手動共有行は表示しません。"
        },
        {
          "reason": "通常のsObjectに isShared() という判定メソッドはありません。"
        },
        {
          "reason": "CustomObject__Share を ParentId と RowCause = Manual で絞ります。ユーザーへの直接共有を確認するなら UserOrGroupId に対象ユーザーIDを指定します。"
        },
        {
          "reason": "ロール階層はアクセス経路の一つですが、どの手動共有行が登録されたかは示しません。"
        }
      ],
      "example": "特定ユーザーへの直接の手動共有行しか検索しない場合、共有先が公開グループで、そのユーザーがグループ経由で見られるケースは判定に含まれません。"
    }
  },
  "110": {
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-recordtypeinfo.html",
    "lesson": {
      "primer": "環境間で変わり得るレコードタイプIDではなく、対象オブジェクトと開発者名を使って実行時にIDを取得します。",
      "options": [
        {
          "reason": "組織内のメタデータの取得に外部SOAP呼び出しは不要です。"
        },
        {
          "reason": "対象オブジェクトの Describe から getRecordTypeInfosByDeveloperName() のマップを取得します。"
        },
        {
          "reason": "Sandbox と本番で同じIDを保証できず、開発者名から動的にも取得していません。"
        },
        {
          "reason": "RecordType を SobjectType と DeveloperName で絞れば、対象オブジェクト内で一致するレコードタイプのIDを取得できます。"
        }
      ],
      "example": "取得できなかった名前は前提の設定漏れとして扱います。画面で選べるタイプを扱うならユーザーへの割り当てと有効状態も別途確認します。"
    }
  },
  "112": {
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/apex-security",
    "lesson": {
      "primer": "Lightningから呼ぶ検索では、レコード共有と、オブジェクト・項目のアクセスを別々に確認します。ここで問われる中心はレコード共有です。",
      "options": [
        {
          "verdict": "条件付き",
          "reason": "共有指定なしでも @AuraEnabled の直接の入口では暗黙の共有適用があり、API 67.0 以降の既定も with sharing です。旧版で別のApexから呼ばれる場合は同じ挙動を前提にしないでください。"
        },
        {
          "reason": "with sharing を明示するので、レコード共有を適用する意図が呼び出し元から独立して伝わります。"
        },
        {
          "reason": "without sharing はレコード共有を適用する宣言ではありません。"
        },
        {
          "reason": "inherited sharing は呼び出し側の共有を継承し、Lightning のエントリーポイントとして使う場合には共有が適用されます。"
        }
      ],
      "example": "入口ではなく共有なしのApexから同じクラスを呼び出す場合、inherited sharing を with sharing と同一視してはいけません。",
      "optionsNote": "設問の想定は明示した2方式ですが、実際の挙動はクラスのAPIバージョンと入口かどうかでも変わります。"
    },
    "explanation": "設問の想定候補は with sharing と inherited sharing です。ただし後者は呼び出し元に従い、共有宣言なしのクラスも Lightning の入口や API 67.0 以降では共有が適用されるため、選択肢は前提付きで読みます。"
  },
  "116": {
    "link": "https://help.salesforce.com/s/articleView?id=customize_cross_object.htm&language=en_US&type=5",
    "lesson": {
      "primer": "数式を置いたレコードから親へたどる参照と、親から多数の子を集める集計を区別します。選択数の指定と、技術的に成り立つ記述の数は一致していません。",
      "options": [
        {
          "verdict": "成り立つ",
          "reason": "公式ヘルプは最大10リレーション先を参照できると説明しています。別に、オブジェクト全体で参照する一意のリレーション数の上限にも注意します。"
        },
        {
          "verdict": "成り立つ",
          "reason": "明細側や参照元側から、主従関係または参照関係をたどって親の項目を参照できます。"
        },
        {
          "verdict": "対象外",
          "reason": "クロスオブジェクト数式が子レコードの集合を直接たどって平均を計算することはできません。"
        },
        {
          "verdict": "成り立つ",
          "reason": "ユーザーが参照先の親レコードを開けなくても、子レコード上で閲覧できる数式項目に親の値が表示される場合があります。"
        },
        {
          "verdict": "条件付きで成り立つ",
          "reason": "参照経路上の親オブジェクトに定義済みの積み上げ集計項目は、その親の項目として参照できます。逆方向の『積み上げ集計にクロスオブジェクト数式を使う』とは別です。"
        }
      ],
      "example": "明細の数式が親の集計済みの値を表示することと、数式そのものが子の集計を実行することは別の処理です。",
      "optionsNote": "指定は3つですが、親への関係をたどれること、10リレーションの上限、意図しない表示に加えて、親に定義済みの集計項目を読むという意味の選択肢も成立します。無理に3つにしません。",
      "reading": [
        {
          "label": "クロスオブジェクト数式の仕様",
          "href": "https://help.salesforce.com/s/articleView?id=customize_cross_object.htm&language=en_US&type=5"
        },
        {
          "label": "クロスオブジェクト数式の注意点",
          "href": "https://help.salesforce.com/s/articleView?id=platform.fields_creating_cross_object_notes.htm&language=en_US&type=5"
        },
        {
          "label": "積み上げ集計項目",
          "href": "https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/roll_up_summary_fields"
        }
      ]
    },
    "explanation": "最大10リレーション、主従関係・参照関係、閲覧権限のない親の値が結果に表示される可能性は公式仕様で確認できます。到達可能な親に定義済みの積み上げ集計項目を読むという意味の記述も成立します。『3つ選択』とは矛盾があり、子を直接平均する記述とは区別します。"
  },
  "119": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/data_modeling/schema_builder",
    "lesson": {
      "primer": "スキーマビルダーはデータ構造を図で確認し、一部の定義を編集する画面です。ページの見せ方を編集する画面ではありません。",
      "options": [
        {
          "reason": "カスタムオブジェクトを作成し、そのオブジェクトに参照関係項目を追加できます。"
        },
        {
          "reason": "標準・カスタムなどのフィルターはありますが、「標準とシステムのみ」を専用の一括ビューとして作ることが設問の想定機能ではありません。"
        },
        {
          "reason": "スキーマビルダーで追加した項目は、既存のページレイアウトに自動で置かれません。"
        },
        {
          "reason": "表示オプションで項目名を隠し、オブジェクト間の関係に絞った図にできます。"
        }
      ],
      "example": "新規項目を作って画面入力欄として使う場合は、オブジェクトマネージャーで項目権限とレイアウト等を別途確認します。"
    }
  },
  "122": {
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-fields-describe.html",
    "lesson": {
      "primer": "変数 opp は取得した商談1件、Opportunity.StageName は項目定義を指すトークンです。欲しいのは「商談フェーズの現在値」ではなく「フェーズという項目の表示名」です。",
      "options": [
        {
          "reason": "opp.StageName はその商談に保存された文字列で、label プロパティを持ちません。"
        },
        {
          "reason": "取得した文字列に getDescribe() は呼べません。項目トークンに対して実行します。"
        },
        {
          "reason": "対象は項目トークンですが、ラベルは直接ドットで取るのでなく Describe して getLabel() で読みます。"
        },
        {
          "reason": "Opportunity.StageName.getDescribe().getLabel() で項目定義の表示ラベルを取得します。"
        }
      ],
      "example": "商談の StageName が Closed Won でも、項目ラベルはフェーズです。選択肢ごとの表示名が必要なら項目自体のラベルと区別します。"
    }
  },
  "126": {
    "link": "https://help.salesforce.com/s/articleView?id=platform.security_data_access.htm&language=en_US&type=5",
    "lesson": {
      "primer": "利用者が何の操作をできるかと、どの取引先レコードを参照できるかを切り分けます。前者はプロファイル・権限セット、後者は主にロール階層や共有です。",
      "options": [
        {
          "reason": "同じロールにいるだけでは上下関係ができず、非公開の他人所有レコードの閲覧は広がりません。"
        },
        {
          "reason": "プロファイルを分けると操作権限は分けられますが、ロールが1つのままでは階層で部下のレコードを見せられません。"
        },
        {
          "reason": "営業マネージャーのロールを営業担当者の上位に置きます。両者のオブジェクト・項目の操作権限が共通なら、プロファイル・権限セットを職位だけで分ける必要はありません。"
        },
        {
          "reason": "権限セットを増やしても、一般的な参照権限を付けるだけではレコードの所有関係に沿った閲覧範囲になりません。広い全件参照権限もこの要件には合いません。"
        }
      ],
      "example": "with sharing は現在ユーザーに見えるレコード全体を対象にします。見えるレコードには自分所有や別経路で共有されたものも含まれ得るので、「直属の担当者が所有する分だけ」なら SOQL 側で営業担当者の所有IDに絞ります。",
      "reading": [
        {
          "label": "権限と共有の違い",
          "href": "https://help.salesforce.com/s/articleView?id=platform.security_data_access.htm&language=en_US&type=5"
        },
        {
          "label": "ロール階層によるアクセス制御",
          "href": "https://help.salesforce.com/s/articleView?id=security_controlling_access_using_hierarchies.htm&language=en_US&type=0"
        }
      ]
    }
  },
  "127": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/secure-serverside-development/mitigate-soql-injection",
    "lesson": {
      "primer": "SOQLの条件値とクエリ構造を分離する設計を選びます。レコードを見る権限と入力の扱いは別問題です。",
      "options": [
        {
          "reason": "with sharing はレコード共有を適用しますが、入力値をクエリ構造から分離する機能ではありません。"
        },
        {
          "reason": "動的SOQLで正しく引用された文字列値の連結が避けられない場合の選択肢です。型変換や項目名の安全性まで一律に保証する仕組みではありません。"
        },
        {
          "reason": "特殊文字の一律削除は正当な名前の表記も変え、任意のクエリ構造に対する防御にはなりません。"
        },
        {
          "reason": "静的SOQLのバインドなら、ユーザーの入力文字列を検索条件の値として渡し、クエリ本体と分けられます。"
        }
      ],
      "example": "名字の検索値にアポストロフィが含まれる場合も、静的SOQLの値バインドなら入力を勝手に削除せずに扱えます。"
    }
  },
  "159": {
    "link": "https://help.salesforce.com/s/articleView?id=sf.admin_exportdata.htm&language=en_US&type=5",
    "lesson": {
      "primer": "組織全体の定期バックアップが目的なので、取引リストの出力ではなく、設定画面のデータエクスポートを使います。",
      "options": [
        {
          "reason": "Data LoaderのCLIも自動処理の部品になりますが、対象ごとの設定やファイルの扱いを別途用意する必要があります。"
        },
        {
          "reason": "データエクスポートを月次で予約し、すべてのデータのほか、画像・ドキュメント・添付や Files を含める設定を確認します。"
        },
        {
          "reason": "Apexの独自バックアップは取得範囲、容量、保管、再実行の設計が必要で、標準機能で足りる条件では不要です。"
        },
        {
          "reason": "レポートは指定データを出力するもので、組織全体と全添付ファイルのバックアップにはなりません。"
        }
      ],
      "example": "設定しただけで復元方法まで決まるわけではありません。実務ではエクスポートの取得と安全な保管、復元テストも確認します。"
    }
  },
  "166": {
    "link": "https://help.salesforce.com/s/articleView?id=platform.fields_creating_global_picklists.htm&language=en_US&type=5",
    "lesson": {
      "primer": "同じ3値を複数の項目で使い、変更を一か所で管理したい問題です。並べ替えと入力制限と値の共通化は別です。",
      "options": [
        {
          "reason": "グローバル選択リスト値セットを作り、各カスタム選択リストが参照すれば共通の許可値と保守先になります。"
        },
        {
          "reason": "必須と並べ替えは空欄や表示順の制御で、値は共通管理できません。"
        },
        {
          "reason": "入力規則で禁止値をはじくことはできますが、各項目・規則に同じ値を持たせると更新先が分散します。"
        },
        {
          "reason": "ローカルなリストを制限するだけでは、各オブジェクトの選択肢を一か所で管理する条件を満たしません。"
        }
      ],
      "example": "今後 High、Medium、Low に Critical を追加するなら、値セットで管理します。対象のレコードタイプで表示する値は別途確認します。"
    }
  },
  "173": {
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html",
    "lesson": {
      "primer": "外部クラスと内部クラスは、それぞれの共有宣言を持てます。見た目上入れ子であることを、共有宣言の継承と取り違えないようにします。",
      "options": [
        {
          "reason": "内外どちらか一方だけにしか指定できない制約はありません。"
        },
        {
          "reason": "内部クラスに外部クラスの共有宣言は自動で継承されません。"
        },
        {
          "reason": "両方に共有宣言を明示できます。"
        },
        {
          "reason": "外部クラスが with sharing だから内部クラスの宣言も自動で同じになる、とはいえません。"
        }
      ],
      "example": "共有が必要な処理のクラス本体で共有モードを明確にします。共有宣言はレコード共有の設定で、項目アクセス確認とは別です。"
    }
  },
  "174": {
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html",
    "lesson": {
      "primer": "ここでは「共有キーワードを書かないとき必ず実行ユーザーの共有に従うか」を問われています。古い試験問題の意図と現在のクラスの既定は切り分けます。",
      "options": [
        {
          "reason": "トリガーが匿名ブロックと同じ実行条件になることはありません。API 67.0以降のクラス既定とも別です。"
        },
        {
          "reason": "HTTPコールアウトは外部リクエストです。呼び出し先の認可はその外部システムの認証主体・設定に依存します。"
        },
        {
          "verdict": "バージョン依存",
          "reason": "古いAPIバージョンの無指定クラスは一律にユーザー共有適用とはいえません。API 67.0以降では、クラスの宣言省略時に with sharing が既定です。"
        },
        {
          "reason": "匿名Apexは共有キーワードでクラス宣言しなくても、実行ユーザーの共有規則を使います。"
        }
      ],
      "example": "同じコード片でも、Execute Anonymous から実行する場合と、古いAPIバージョンの共有省略クラスに移す場合では条件が変わります。"
    }
  },
  "182": {
    "link": "https://help.salesforce.com/s/articleView?id=platform.schema_builder_elements_fields_delete_custom.htm&language=en_US&type=5",
    "lesson": {
      "primer": "項目を先に消して参照コードを自動修正するのではなく、依存している側を先に修正します。",
      "options": [
        {
          "reason": "参照を除いた時点では項目定義は残ります。項目の削除操作が別途必要です。"
        },
        {
          "reason": "Apexなどで当該項目を参照している箇所を取り除いてから、スキーマビルダーで項目を削除します。"
        },
        {
          "reason": "スキーマビルダーで削除の印だけ付けるという手順は必要ありません。"
        },
        {
          "reason": "項目を消しても、それを参照するApex・数式・フロー等のロジックを自動で修正する機能ではありません。"
        }
      ],
      "example": "コードだけでなく、数式や入力規則、フローなどに依存が残っていないかも確認します。"
    }
  },
  "190": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/data_modeling/object_relationships",
    "lesson": {
      "primer": "優先する要件は面接のアクセスを候補者と独立させることです。その制約下で面接件数を再集計します。",
      "options": [
        {
          "reason": "通常のカスタム参照関係には標準の積み上げ集計は使えません。"
        },
        {
          "reason": "主従関係は集計には向きますが、面接レコードの共有を候補者と独立させる条件に合いません。"
        },
        {
          "reason": "参照関係を面接側に置くと、候補者と関連付けつつ面接の所有者・共有を独立させられます。"
        },
        {
          "reason": "設問の方式では面接側のトリガーで候補者ごとの件数を計算し、候補者の項目を更新します。"
        }
      ],
      "example": "候補者Aの面接をBに移した場合は、Aを減らしてBを増やします。実装では作成・削除・復元・親変更、0件になった親、一括処理を検証します。"
    }
  },
  "192": {
    "link": "https://help.salesforce.com/s/articleView?id=relationships_manytomany.htm&language=en_US&type=5",
    "lesson": {
      "primer": "多対多の表現と、関連づけが片親なしで残らない仕組みの両方が必要です。",
      "options": [
        {
          "reason": "単一の主従関係は一対多です。同じ部品を複数エンジンと結び付けられません。"
        },
        {
          "reason": "中間レコードに両方への主従関係を持たせれば、各組み合わせを保存し、両方の親を必須にできます。"
        },
        {
          "reason": "部品側の単一参照だけでは、同じ部品を複数のエンジンと結び付けられません。"
        },
        {
          "reason": "2本の参照でも多対多は作れますが、そのままでは親必須や孤立防止の動作は保証しません。参照に別途必須・削除時制御を設計する方法はあります。"
        }
      ],
      "example": "部品PをエンジンA・Bの両方に使う場合、部品Pを複製するのでなく、A–P と B–P の2件を作ります。"
    }
  },
  "195": {
    "link": "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html",
    "lesson": {
      "primer": "標準の Contact を作成する際、どの項目を直接入力するかを問う問題です。組織独自の必須条件は別です。",
      "options": [
        {
          "reason": "AccountId は所属取引先への参照です。標準ではContactの作成に常に必須ではありません。"
        },
        {
          "reason": "Name は複合項目で、氏名を作るときは構成項目に値を入れます。"
        },
        {
          "reason": "標準の必須入力は LastName です。"
        },
        {
          "reason": "FirstName は標準では任意です。"
        }
      ],
      "example": "姓だけ入力して Contact を作れるのが標準仕様です。組織で取引先を必須にする入力規則などがある場合は、その追加条件にも従います。"
    }
  },
  "196": {
    "link": "https://help.salesforce.com/s/articleView?id=platform.external_object_indirect_lookup_relationships.htm&language=ja&type=5",
    "lesson": {
      "primer": "子が外部注文、親が Salesforce 内の取引先で、SalesforceのレコードIDではなく外部の顧客番号で照合するケースです。",
      "options": [
        {
          "reason": "外部注文を通常の主従関係の明細にする要件ではありません。"
        },
        {
          "reason": "外部オブジェクト側の共通キーを、Salesforce側親の一意な外部ID項目と照合します。"
        },
        {
          "reason": "通常の参照関係はSalesforce側親をSalesforceのレコードIDで識別する場合の方式です。"
        },
        {
          "reason": "階層関係はユーザーオブジェクトの関係を作る特殊な参照で、取引先と外部注文の関係には使いません。"
        },
        {
          "reason": "外部参照では親が外部オブジェクトですが、この設問で親はSalesforce内の取引先です。"
        }
      ],
      "example": "外部注文の AccountCode が A-42 なら、取引先の一意な外部ID項目が A-42 のレコードを親として表示します。"
    }
  },
  "199": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/roll_up_summary_fields",
    "lesson": {
      "primer": "インターンに商談レコードを開く権限を渡すのではなく、取引先にある集計済みの日付を見せます。",
      "options": [
        {
          "reason": "親を更新するワークフローは、商談群の最大日付の再集計をそのまま提供しません。"
        },
        {
          "reason": "取引先の数式は関連する子の商談集合を直接走査して MAX を計算できません。"
        },
        {
          "reason": "取引先の標準の積み上げ集計で商談の CloseDate の MAX を求めます。集計項目の閲覧権限は取引先側で設計します。"
        },
        {
          "reason": "取引先トリガーでは、商談だけが更新されたときに必ずしも実行されません。"
        }
      ],
      "example": "商談の完了予定日が3/1と3/10ならMAXは3/10です。「成立済みだけ」なら集計条件を追加し、予定日全体のMAXとは区別します。"
    }
  },
  "221": {
    "link": "https://help.salesforce.com/s/articleView?id=relationships_considerations.htm&language=en_US&type=5",
    "lesson": {
      "primer": "Case_Defect の2本の主従関係では、両方の親へのアクセスが中間レコードの共有に影響します。",
      "options": [
        {
          "reason": "ケースだけを共有しても、欠陥側のアクセス条件が満たされなければ足りません。"
        },
        {
          "reason": "欠陥だけを共有しても、ケース側のアクセス条件が満たされなければ足りません。"
        },
        {
          "reason": "明細側の連結レコードを独立した共有の起点にするモデルではありません。"
        },
        {
          "reason": "ケース・欠陥の両方への必要なアクセスを付与します。操作に必要な権限は各関連の共有設定も確認します。"
        }
      ],
      "example": "閲覧だけと編集・作成・削除に必要な権限は同一とは限りません。親にアクセスがあっても、連結オブジェクトに必要なオブジェクト権限は別途必要です。"
    }
  },
  "223": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/scalability-with-salesforce/manage-data-at-scale-with-salesforce",
    "lesson": {
      "primer": "500件という件数ではなく、対象オブジェクトが商談であることがツール選択の決め手です。",
      "options": [
        {
          "reason": "取引先への関連付けにはCSVの値やマッピングが必要です。Data Loaderを選ぶだけで対応する親が自動特定されるわけではありません。"
        },
        {
          "reason": "Data Loader は外部アプリケーションとして実行します。ブラウザー内の機能はデータインポートウィザードです。"
        },
        {
          "reason": "500件は件数だけならウィザードの想定範囲内です。"
        },
        {
          "reason": "ウィザードの対象オブジェクト一覧に商談はないため、件数が少なくても商談を扱える Data Loader が必要です。"
        }
      ],
      "example": "同じ500件でも、対象が対応済みの取引先ならウィザードを検討できます。"
    }
  },
  "226": {
    "link": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-polymorph-keys.html",
    "lesson": {
      "primer": "1つの参照欄に複数の種類のIDが入れ替わって入る場合が多態的です。参照欄が2つあることとは違います。",
      "options": [
        {
          "reason": "Event.WhatId は取引先・商談・ケースなどのうち1つを参照できます。"
        },
        {
          "reason": "Account.ParentId の参照先は Account 固定です。"
        },
        {
          "reason": "普通のカスタム参照項目は、設定した1種類のオブジェクトを参照します。"
        },
        {
          "reason": "LeadId と ContactId はそれぞれ参照先が違う別項目です。"
        }
      ],
      "example": "Event.WhatId が商談を指すイベントと、ケースを指すイベントの両方を作れます。"
    }
  },
  "232": {
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html",
    "lesson": {
      "primer": "既存注文の配送状況を更新したいので、連絡先を見つけるためのメールアドレスと、注文自体を特定するキーを分けます。",
      "options": [
        {
          "reason": "OMSの注文番号を外部IDとして、同じ注文番号を使う upsert で作成または更新を行います。"
        },
        {
          "reason": "同じ注文番号を異なる注文に再利用すると、別注文を誤って更新するので、OMS内で一意であることを確認します。Salesforce側も必要に応じてユニークにします。"
        },
        {
          "reason": "同じ人が2回注文できるので、連絡先のメールアドレスは注文そのものの識別子にはなりません。"
        },
        {
          "reason": "重複作成後に削除するより、取り込み時に正しいキーを使って重複作成を防ぎます。"
        }
      ],
      "example": "同じメールで注文O-15とO-16がある場合、O-15の配送通知はO-15の注文だけを更新します。"
    }
  },
  "254": {
    "link": "https://help.salesforce.com/s/articleView?id=copilot_considerations.htm&language=en_US&type=5",
    "lesson": {
      "primer": "エージェントが会話できる言語、構築時の指示を書く言語、毒性検知の対応言語は別々です。",
      "options": [
        {
          "reason": "毒性検知の対応言語は、Agentforce全体の会話対応言語と一致するとは限りません。"
        },
        {
          "reason": "公式の考慮事項では、サブエージェントやアクションの指示に英語のみの制約があります。会話の対応言語とは別です。"
        },
        {
          "reason": "言語・トーンは設定に関する記述で、どの種類でどの言語が利用できるかという制約には答えていません。"
        },
        {
          "reason": "言語のサポートはエージェントの種類ごとに異なります。音声とテキスト、利用チャネルの条件も別に確認します。"
        }
      ],
      "example": "チャットで使える言語だからといって、同じエージェントの音声応答や指示文でも使えるとは限りません。",
      "reading": [
        {
          "label": "Agentforce の考慮事項",
          "href": "https://help.salesforce.com/s/articleView?id=copilot_considerations.htm&language=en_US&type=5"
        },
        {
          "label": "言語のサポート",
          "href": "https://help.salesforce.com/s/articleView?id=005224412&language=en_US&type=1"
        }
      ]
    }
  },
  "255": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/formula_fields",
    "lesson": {
      "primer": "数式は数式定義と、レコードから読み取って計算する結果を分けます。値を保存する数値や文字の項目とは挙動が違います。",
      "options": [
        {
          "reason": "自分自身を参照すると循環するため、その項目を自分の数式へ入れられません。"
        },
        {
          "reason": "数式の定義は保存されますが、計算結果そのものを編集できる項目値として保存する仕組みではありません。"
        },
        {
          "reason": "依存している項目を削除したり、互換性のない型に変更したりする前に数式を修正します。項目ラベル変更など、すべての編集が禁止されるという意味ではありません。"
        },
        {
          "reason": "参照関係などをたどり、関連する親の値を数式で参照できます。"
        }
      ],
      "example": "単価1,000円、数量2の注文合計は2,000円です。数量を3に保存して再取得すると合計は3,000円になり、合計項目へ直接書き込む必要はありません。"
    }
  },
  "260": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/roll_up_summary_fields",
    "lesson": {
      "primer": "注文全体は最後の明細が入手できるまで出荷できません。注文が主側、明細が従側なので、注文側に集計を置きます。",
      "options": [
        {
          "reason": "明細ごとの関数では親に関連する全明細の日付を集計できません。"
        },
        {
          "reason": "COUNTが返すのは件数です。日付の最大値にはなりません。"
        },
        {
          "reason": "親の注文に積み上げ集計を定義し、従側の利用可能日で MAX を選びます。"
        },
        {
          "reason": "CEILINGは数値の丸めであり、日付の比較や子から親への集計ではありません。"
        }
      ],
      "example": "8/1、8/4、8/6の明細がある注文の出荷可能日は、すべての日付が確定しているなら8/6です。"
    }
  },
  "267": {
    "link": "https://help.salesforce.com/s/articleView?id=platform.security_data_access.htm&language=en_US&type=5",
    "lesson": {
      "primer": "データ取り込みの方法と、取り込み後に誰が何を読めるかは別です。機密なのが特定項目なら、項目レベルセキュリティで見せる相手を制御します。",
      "options": [
        {
          "reason": "CLIの選択は取り込み方法です。ユーザー権限を設定する発想は正しいですが、どの権限で機密項目を制限するかが明記されていません。"
        },
        {
          "reason": "カスタムApexを書くこと自体で権限設計の代わりにはなりません。取り込んだ後の画面・APIも対象です。"
        },
        {
          "reason": "暗号化は機密保護の層の一つですが、組織内で項目を読めるユーザーを設定する方法そのものではありません。"
        },
        {
          "reason": "項目レベルセキュリティで機密欄の参照・編集を絞る点が要件に合います。ウィザードを使えるかは対象オブジェクト・件数で判断します。"
        }
      ],
      "example": "例えば取引先の連絡先情報は営業に見せても、機密の審査情報欄だけは許可した担当者に限定できます。機密がレコード単位なら共有設定も必要です。"
    }
  },
  "268": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/large-data-volumes/load-your-data",
    "lesson": {
      "primer": "一度に送れる件数、保存できる容量、ツールの利用形態を別々の条件として整理します。",
      "options": [
        {
          "reason": "Bulk APIは大量取込み向けですが、保存容量の上限は適用されます。"
        },
        {
          "reason": "PCにインストールするアプリとされているのは Data Loader の方です。データインポートウィザードはブラウザー内で使います。"
        },
        {
          "reason": "処理方式が Bulk API でも Sandbox の保存容量は変わりません。"
        },
        {
          "reason": "Developer と Developer Pro は標準のデータストレージ容量が異なります。"
        }
      ],
      "example": "Salesforceの既定は Developer が200 MB、Developer Pro が1 GBです。利用中の組織の実値はアップグレード有無を含めて設定で確認します。",
      "reading": [
        {
          "label": "Sandboxの種別と容量",
          "href": "https://help.salesforce.com/s/articleView?id=data_sandbox_environments.htm&language=en_US&type=0"
        },
        {
          "label": "大量データの取り込み",
          "href": "https://trailhead.salesforce.com/content/learn/modules/large-data-volumes/load-your-data"
        }
      ]
    }
  },
  "270": {
    "link": "https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-considerations.html",
    "lesson": {
      "primer": "Agentforceの制約は、API、メッセージングチャネル、アクション機構それぞれで違います。設問は方式や時点を明示していません。",
      "options": [
        {
          "reason": "バージョン管理がサポートされるという記述は、そのままでは制限事項ではありません。扱える版数など別の制約はあり得ます。"
        },
        {
          "reason": "メッセージの長さ制限はチャネルごとにあり、上限を超えた受信メッセージが配信されない場合があります。"
        },
        {
          "verdict": "仕様・方式に依存",
          "reason": "Salesforce Help にプリミティブ型のみの記載がありますが、現在の公式開発ガイドにはApexアクションで複雑型を扱える方式もあります。一律の制限とはいえません。"
        },
        {
          "reason": "現在の公式Agent APIガイドのタイムアウトは120秒で、90秒ではありません。"
        }
      ],
      "example": "導入時はSMSなど実際に使うチャネルの制限と、選んだアクション方式の入力・出力型を別々に確認します。",
      "optionsNote": "現在の公式資料はアクション方式ごとに条件が異なり、（2つ選択）と断定できません。",
      "reading": [
        {
          "label": "Agent API の制約",
          "href": "https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-considerations.html"
        },
        {
          "label": "Service Agent のメッセージ制限",
          "href": "https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US&type=5"
        },
        {
          "label": "Apex ベースの複雑型",
          "href": "https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-apex.html"
        }
      ]
    }
  },
  "271": {
    "link": "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html",
    "lesson": {
      "primer": "子を別の親へ付け替える設問です。カスタムの主従関係で使う設定と、標準の OrderItem.OrderId の動作を分けて考えます。",
      "options": [
        {
          "reason": "共有適用を変えてもリレーション項目そのものの更新可否は変わりません。"
        },
        {
          "verdict": "カスタム主従なら想定候補",
          "reason": "カスタム主従では『親の変更を許可』が該当します。ただし標準 OrderItem.OrderId に同じ設定があると考えてはいけません。"
        },
        {
          "reason": "外部参照関係は外部オブジェクトを親として連携する仕組みで、既存の注文明細を別注文に移し替えるための設定ではありません。"
        },
        {
          "reason": "連結オブジェクトの追加は、既存の注文明細が属する注文を変更しません。"
        }
      ],
      "example": "標準オブジェクトで設計するなら、対象機能の公式仕様と項目の更新可否を確認します。変更不可なら、単純にOrderIdを上書きする実装を前提にしません。",
      "optionsNote": "想定解と標準オブジェクトの設問例が一致しないため、実装どおりの答えとして断定しません。"
    }
  },
  "273": {
    "link": "https://help.salesforce.com/s/articleView?id=relationships_manytomany.htm&language=en_US&type=5",
    "lesson": {
      "primer": "「応募した」という出来事を保存する必要があります。応募者や求人の定義ではなく、その2つを結ぶ応募レコードを作ります。",
      "options": [
        {
          "reason": "応募オブジェクトが応募者と求人を参照すれば、同じ人の応募先を複数記録できます。"
        },
        {
          "reason": "応募者側に1つの求人参照を持つだけでは、同時に複数の求人へ応募した状態を記録できません。"
        },
        {
          "reason": "応募者側に1つの求人主従項目を作っても、1人に複数の求人を関連付けるモデルにはなりません。"
        },
        {
          "reason": "数式は既存の関連を参照して表示できますが、応募の組み合わせ自体を記録するデータにはなりません。"
        }
      ],
      "example": "応募者Aが求人Xと求人Yに応募したら、応募レコードを2件作ります。応募日や結果もそれぞれ別に管理できます。"
    }
  },
  "327": {
    "link": "https://trailhead.salesforce.com/content/learn/modules/platform_dev_basics/platform_dev_basics_intro",
    "lesson": {
      "primer": "Salesforceのマルチテナントは基盤を複数の顧客組織で共有しますが、データへのアクセス権は同じ組織内の共有と区別します。",
      "options": [
        {
          "reason": "組織全体のデフォルトは組織内のユーザー間の共有設定です。他のテナントにデータを見せる設定ではありません。"
        },
        {
          "reason": "ガバナ制限はApexやデータ操作のリソース使用量に上限を設け、一つの組織の処理が基盤を占有する影響を抑えます。"
        },
        {
          "reason": "ポリグロット永続性は複数種類のデータストアを使い分ける考え方です。グローバルな多言語UIを実現する説明ではありません。"
        },
        {
          "reason": "ドメイン名は組織へのアクセス先であり、パッケージのコードなどから参照する名前空間の代わりではありません。"
        }
      ],
      "example": "ある処理でループごとにSOQLを発行して上限に達した場合、クエリをループの外でまとめるなど、そのトランザクションの使用量を抑えます。"
    }
  },
  "16": {
    "explanation": "開発者コンソールは、Salesforce 組織内で Apex コードを作成・編集し、Execute Anonymous で断片を実行してログを表示できる IDE です。",
    "detail": "調査なら匿名 Apex を一度実行し、ログから SOQL の件数や DML の失敗を追います。REST リクエストの専用クライアントや、組織間のメタデータ移行ツールとは用途が違います。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html",
    "lesson": {
      "options": [
        {
          "reason": "REST リクエストを送る汎用クライアントという説明が違います。"
        },
        {
          "reason": "匿名実行、Apex の編集、デバッグログの確認ができます。"
        },
        {
          "reason": "組織内でコードを保存することと、別の組織にデプロイすることは別です。"
        },
        {
          "reason": "汎用 REST クライアント・組織間デプロイを備えたツールという説明が違います。"
        }
      ]
    }
  },
  "23": {
    "explanation": "Apex テストだけを起動するなら、設定の Apex テスト実行、Tooling API、Salesforce CLI のいずれかを使えます。この設問の Salesforce DX は CLI などを含む開発ワークフローの名称です。",
    "detail": "ブラウザーで人が実行するなら設定、CI スクリプトなら sf apex run test、アプリから直接実行要求を送るなら Tooling API を選べます。Metadata API のテスト指定はデプロイの検証に付随するものです。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_run_test.html"
  },
  "24": {
    "explanation": "変更セットは、同じ本番から作られた Sandbox 同士など、関連する組織間で Salesforce の設定やコードを送る仕組みです。受信先が接続でアップロードを許可し、受信側で変更セット全体を一つのトランザクションとして適用します。",
    "detail": "Apex クラスや項目の定義は送れますが、取引先レコードやカスタム設定のレコード値は送れません。送信元から受信先への処理であり、変更を双方向に同期する機能でもありません。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.changesets_implementation_notes.htm&language=en_US&type=5"
  },
  "25": {
    "explanation": "Test.getStandardPricebookId() は、既存の業務データを見ない単体テストで標準価格表の ID を取得する専用メソッドです。Pricebook2 全体を開放するわけではありません。",
    "detail": "テスト用 Product2 を作り、その Id と取得した標準価格表 Id を指定して PricebookEntry を挿入します。商談商品を試すなら、商談にも同じ価格表を指定し、そのエントリを商談商品に使います。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-test.html"
  },
  "26": {
    "explanation": "開発者コンソールの［Tests］にある Overall Code Coverage は、実行結果を集計したクラス／トリガーごとのカバレッジを確認する場所です。",
    "detail": "対象クラスを選ぶと、実行された行と未実行行を見分けられます。どの行を通ったかを確認した後は、例外や分岐など期待する結果をアサートしているかも確認します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html"
  },
  "29": {
    "explanation": "Database.insert(a, false) は、対象レコードの業務上の保存エラーを戻り値 Database.SaveResult で返せるため、戻り値を捨てると何が起きたか分かりません。",
    "detail": "Database.SaveResult result = Database.insert(a, false); とし、失敗時の result.getErrors() からステータスコード、メッセージ、対象項目を見ます。複数レコードの場合は結果リストが入力リストと同じ順です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database-saveresult.html"
  },
  "30": {
    "explanation": "@TestSetup を付けた引数なしの static void メソッドに共通レコードの作成を置きます。クラス内のテスト群より先に実行され、個々のテストは同じ初期データから独立に検証します。",
    "detail": "テスト内では SOQL で必要な共通レコードを取得します。一つのテストで更新した状態を次のテストが引き継ぐ前提にせず、個別条件は各テスト内で用意します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-testsetup-using.html"
  },
  "32": {
    "explanation": "Test.setCreatedDate(recordId, dateTime) で、テスト内で挿入したレコードの作成日時を変更できます。SeeAllData=true で見えている既存レコードを変更するための API ではありません。",
    "detail": "たとえば作成から90日超のデータだけを対象にする処理なら、同じテストで89日前と91日前のレコードを用意して、対象と非対象の両方をアサートできます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-test.html"
  },
  "34": {
    "explanation": "通常の RunLocalTests／RunAllTestsInOrg は、実行したテストが成功し、全体の Apex カバレッジが75%以上で、各トリガーに何らかのカバレッジが必要です。RunSpecifiedTests はデプロイ対象の各クラス・トリガーそれぞれで75%以上が必要です。",
    "detail": "ヘルパークラスを直接呼んで全体が80%でも、トリガーの行を通らなければ通常の本番要件を満たしません。レコードを実際に挿入・更新し、トリガーの結果を確かめます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-tests.html",
    "lesson": {
      "reading": [
        {
          "label": "通常の Apex テスト条件",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-tests.html"
        },
        {
          "label": "指定テスト時のカバレッジ条件",
          "href": "https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-deploy-run-specific-tests.html"
        }
      ]
    }
  },
  "36": {
    "explanation": "TraceFlag の対象にできるのはユーザー、Apex クラス、Apex トリガーです。ユーザーの実行を記録する設定と、特定コードのログレベルを差し替える設定は別の役割です。",
    "detail": "処理を実行した人のログを取得したうえで、特定トリガーの情報を詳しくしたいときだけクラス／トリガーのフラグを追加します。クラスやトリガーだけに設定してもログの生成は始まりません。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.code_debug_log_classes_setup.htm&language=en_US&type=5"
  },
  "38": {
    "explanation": "スクラッチ組織は、認証済みの Dev Hub を使い、Salesforce CLI の sf org create scratch から作成します。スクラッチ組織のエディションや機能は定義ファイルで指定できます。",
    "detail": "たとえば sf org create scratch --target-dev-hub MyHub --definition-file config/project-scratch-def.json --alias MyScratch のように、管理元と構成を指定します。本番環境を複製する Sandbox 作成とは別です。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_create_scratch.html"
  },
  "39": {
    "explanation": "Lightning のホームに Paused Flow Interviews コンポーネントが配置されていれば、参照権限のある一時停止中のフロー実行を見られます。すべてのホームに自動で現れるわけではありません。",
    "detail": "一時停止や失敗の実行を管理する場合は、利用可能なら Automation アプリの Monitor も確認します。フローの定義一覧や Apex の待機キューは、個別の実行を管理する場所ではありません。",
    "link": "https://help.salesforce.com/s/articleView?id=sf.flow_pause_cmp.htm&language=en_US&release=246.10.0&type=5"
  },
  "43": {
    "explanation": "200件分の一意の Name を持つ CSV を静的リソースに置き、Test.loadData(Account.SObjectType, 'Accounts200') を呼びます。静的リソースの作成と取り込みコードの両方が必要です。",
    "detail": "Test.loadData は CSV を読むだけでなく取引先を挿入するため、挿入イベントのトリガーを通ります。戻り値のレコードを確認し、できれば200件の対象に期待した結果が反映されたことも検証します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/apex-testing-load-data.html"
  },
  "53": {
    "explanation": "200件分の一意の Name を持つ CSV を静的リソースに置き、Test.loadData(Account.SObjectType, 'Accounts200') を呼びます。静的リソースの作成と取り込みコードの両方が必要です。",
    "detail": "Test.loadData は CSV を読むだけでなく取引先を挿入するため、挿入イベントのトリガーを通ります。戻り値のレコードを確認し、できれば200件の対象に期待した結果が反映されたことも検証します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/apex-testing-load-data.html"
  },
  "54": {
    "explanation": "匿名 Apex は保存していないコード片を一度実行する仕組みです。既存バッチを Database.executeBatch で起動することや、既存の Schedulable を System.schedule で登録することはできます。",
    "detail": "匿名実行だけで永続的なテストコードは追加されません。また、15,000件の削除を一つのトランザクションで試すと通常の DML 行数上限 10,000 を超えます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-anonymous-block.html"
  },
  "68": {
    "explanation": "問題がサーバー側で起きているか確認するには、開発者コンソールの Log Inspector／Execution Overview で Apex、SOQL や DML の時間を調べます。",
    "detail": "保存ボタンで遅くなるなら、ログの時系列から長い SOQL や複数回の DML を探します。ログ上の処理は短いのに表示が遅ければ、ブラウザーで通信や描画を切り分けます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-debugging-system-log-console.html"
  },
  "71": {
    "explanation": "Salesforce CLI を CI のジョブから呼ぶと、デプロイや Apex テストを同じ手順で自動実行できます。開発者コンソールの手動操作や VS Code 自体が自動化の実行基盤になるわけではありません。",
    "detail": "テストを単独で起動するなら sf apex run test。デプロイ自体を検証するなら sf project deploy validate でテストレベルと対象を設定し、結果を CI の成否に反映させます。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_run_test.html"
  },
  "72": {
    "explanation": "Tooling API の FlowTestCoverage を SOQL で調べると、どのフロー／プロセスに Apex テストによるカバレッジが記録されているか分かります。",
    "detail": "有効化するデプロイでこの基準が適用されるときは、本番組織でカバーされた対象の数を、有効な対象全体と比較します。フローの要素ごとの通過率や Apex の75%とは別の判定です。",
    "link": "https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flowtestcoverage.html"
  },
  "74": {
    "explanation": "一般の Flow Builder デバッグで、レコード型入力変数の値は指定できません。また、Pause を選ぶか待機要素に達するとフローを閉じ、デバッグを終了します。",
    "detail": "レコードトリガーフローで起点レコードを選ぶ操作は別です。DML を戻すかどうかもデバッグ方式で決まり、通常のデバッグすべてがロールバックされるわけではありません。",
    "link": "https://help.salesforce.com/s/articleView?id=flow_considerations_troubleshooting.htm&language=en_US&type=5"
  },
  "91": {
    "explanation": "変更セットは、同じ本番から作られた Sandbox 同士など、関連する組織間で Salesforce の設定やコードを送る仕組みです。受信先が接続でアップロードを許可し、受信側で変更セット全体を一つのトランザクションとして適用します。",
    "detail": "Apex クラスや項目の定義は送れますが、取引先レコードやカスタム設定のレコード値は送れません。送信元から受信先への処理であり、変更を双方向に同期する機能でもありません。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.changesets_implementation_notes.htm&language=en_US&type=5"
  },
  "106": {
    "explanation": "Apex テストだけを起動するなら、設定の Apex テスト実行、Tooling API、Salesforce CLI のいずれかを使えます。この設問の Salesforce DX は CLI などを含む開発ワークフローの名称です。",
    "detail": "ブラウザーで人が実行するなら設定、CI スクリプトなら sf apex run test、アプリから直接実行要求を送るなら Tooling API を選べます。Metadata API のテスト指定はデプロイの検証に付随するものです。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_run_test.html"
  },
  "146": {
    "explanation": "@TestSetup を付けた引数なしの static void メソッドに共通レコードの作成を置きます。クラス内のテスト群より先に実行され、個々のテストは同じ初期データから独立に検証します。",
    "detail": "テスト内では SOQL で必要な共通レコードを取得します。一つのテストで更新した状態を次のテストが引き継ぐ前提にせず、個別条件は各テスト内で用意します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-testsetup-using.html"
  },
  "161": {
    "explanation": "Salesforce CLI を CI のジョブから呼ぶと、デプロイや Apex テストを同じ手順で自動実行できます。開発者コンソールの手動操作や VS Code 自体が自動化の実行基盤になるわけではありません。",
    "detail": "テストを単独で起動するなら sf apex run test。デプロイ自体を検証するなら sf project deploy validate でテストレベルと対象を設定し、結果を CI の成否に反映させます。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_run_test.html"
  },
  "187": {
    "explanation": "Test.getStandardPricebookId() は、既存の業務データを見ない単体テストで標準価格表の ID を取得する専用メソッドです。Pricebook2 全体を開放するわけではありません。",
    "detail": "テスト用 Product2 を作り、その Id と取得した標準価格表 Id を指定して PricebookEntry を挿入します。商談商品を試すなら、商談にも同じ価格表を指定し、そのエントリを商談商品に使います。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-test.html"
  },
  "212": {
    "explanation": "200件分の一意の Name を持つ CSV を静的リソースに置き、Test.loadData(Account.SObjectType, 'Accounts200') を呼びます。静的リソースの作成と取り込みコードの両方が必要です。",
    "detail": "Test.loadData は CSV を読むだけでなく取引先を挿入するため、挿入イベントのトリガーを通ります。戻り値のレコードを確認し、できれば200件の対象に期待した結果が反映されたことも検証します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/apex-testing-load-data.html"
  },
  "243": {
    "explanation": "一般の Flow Builder デバッグで、レコード型入力変数の値は指定できません。また、Pause を選ぶか待機要素に達するとフローを閉じ、デバッグを終了します。",
    "detail": "レコードトリガーフローで起点レコードを選ぶ操作は別です。DML を戻すかどうかもデバッグ方式で決まり、通常のデバッグすべてがロールバックされるわけではありません。",
    "link": "https://help.salesforce.com/s/articleView?id=flow_considerations_troubleshooting.htm&language=en_US&type=5"
  },
  "297": {
    "explanation": "Test.setCreatedDate(recordId, dateTime) で、テスト内で挿入したレコードの作成日時を変更できます。SeeAllData=true で見えている既存レコードを変更するための API ではありません。",
    "detail": "たとえば作成から90日超のデータだけを対象にする処理なら、同じテストで89日前と91日前のレコードを用意して、対象と非対象の両方をアサートできます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-test.html"
  },
  "298": {
    "explanation": "通常の RunLocalTests／RunAllTestsInOrg は、実行したテストが成功し、全体の Apex カバレッジが75%以上で、各トリガーに何らかのカバレッジが必要です。RunSpecifiedTests はデプロイ対象の各クラス・トリガーそれぞれで75%以上が必要です。",
    "detail": "ヘルパークラスを直接呼んで全体が80%でも、トリガーの行を通らなければ通常の本番要件を満たしません。レコードを実際に挿入・更新し、トリガーの結果を確かめます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-tests.html",
    "lesson": {
      "reading": [
        {
          "label": "通常の Apex テスト条件",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-tests.html"
        },
        {
          "label": "指定テスト時のカバレッジ条件",
          "href": "https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-deploy-run-specific-tests.html"
        }
      ]
    }
  },
  "300": {
    "explanation": "TraceFlag の対象にできるのはユーザー、Apex クラス、Apex トリガーです。ユーザーの実行を記録する設定と、特定コードのログレベルを差し替える設定は別の役割です。",
    "detail": "処理を実行した人のログを取得したうえで、特定トリガーの情報を詳しくしたいときだけクラス／トリガーのフラグを追加します。クラスやトリガーだけに設定してもログの生成は始まりません。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.code_debug_log_classes_setup.htm&language=en_US&type=5"
  },
  "303": {
    "explanation": "匿名 Apex は保存していないコード片を一度実行する仕組みです。既存バッチを Database.executeBatch で起動することや、既存の Schedulable を System.schedule で登録することはできます。",
    "detail": "匿名実行だけで永続的なテストコードは追加されません。また、15,000件の削除を一つのトランザクションで試すと通常の DML 行数上限 10,000 を超えます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-anonymous-block.html"
  },
  "314": {
    "explanation": "問題がサーバー側で起きているか確認するには、開発者コンソールの Log Inspector／Execution Overview で Apex、SOQL や DML の時間を調べます。",
    "detail": "保存ボタンで遅くなるなら、ログの時系列から長い SOQL や複数回の DML を探します。ログ上の処理は短いのに表示が遅ければ、ブラウザーで通信や描画を切り分けます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-debugging-system-log-console.html"
  },
  "317": {
    "explanation": "Salesforce CLI を CI のジョブから呼ぶと、デプロイや Apex テストを同じ手順で自動実行できます。開発者コンソールの手動操作や VS Code 自体が自動化の実行基盤になるわけではありません。",
    "detail": "テストを単独で起動するなら sf apex run test。デプロイ自体を検証するなら sf project deploy validate でテストレベルと対象を設定し、結果を CI の成否に反映させます。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_run_test.html"
  },
  "77": {
    "explanation": "Visualforce のカスタムコントローラーを試すときは、まず Test.setCurrentPage で対象ページを設定し、currentPage().getParameters().put で URL パラメータを用意してからコントローラーを生成します。",
    "detail": "たとえば初期 URL の input を読むコンストラクタなら、先に値を設定し、その後で save() を呼びます。返された PageReference の getUrl() と、必要なら保存内容もアサートします。PageReference は DML で挿入するレコードではありません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-error-handling.html"
  },
  "80": {
    "explanation": "複数のテストクラスで再利用するのはテストレコードそのものではなく、そのデータを生成する共通テストユーティリティです。各クラスがファクトリを呼び、独立したテストの入力を作ります。",
    "detail": "例えば TestDataFactory.createAccount で有効な取引先を用意すると、必須項目が増えても生成処理を一か所直せます。@TestSetup 単独では、そのクラス内の各メソッドでの共有に限られます。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/apex_testing/apex_testing_data"
  },
  "95": {
    "explanation": "設定の［Apex クラス］画面にある組織全体のカバレッジ見積もりと、開発者コンソールの［Tests］の Overall Code Coverage がこの設問の参照先です。",
    "detail": "単一のテスト実行画面で合否を見ても組織全体の割合とは限りません。現在のカバレッジが必要なら対象テストを実行し直し、設定の数字は見積もりであると区別します。",
    "link": "https://help.salesforce.com/s/articleView?id=000199478&language=en_US&type=1"
  },
  "101": {
    "explanation": "API 24.0 以降、SeeAllData=true はメソッド単位でアクセスを広げられます。クラス全体が true の場合はメソッドに false を書いても閉じられません。Profile など一部の設定は既定の隔離下でも参照できます。",
    "detail": "既存 Product2 をあてにせずテスト用商品を生成します。標準価格表の ID が必要なら Test.getStandardPricebookId() を利用できます。@IsTest で指定したテストクラスは Apex コード容量の集計対象外です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/apex-testing-seealldata-using.html"
  },
  "107": {
    "explanation": "決まった値を持つ複数のレコードを再現するには、CSV を静的リソースとして登録し、Test.loadData(sObjectType, resourceName) で挿入します。JSON や既存組織に対する単なる SOQL では同じ準備になりません。",
    "detail": "たとえば取引先 CSV の見出しを Name として2行用意すると、毎回同じ2件を使えます。異なる組織でも再現できますが、必須項目や入力規則を満たすデータにする必要があります。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/apex-testing-load-data.html"
  },
  "123": {
    "explanation": "期待したカスタム例外を、単体テストの try/catch でその具体的な型として受け、必要なら例外のメッセージや付随する状態をアサートします。",
    "detail": "呼び出し直後に Assert.fail('例外が必要') を置けば、例外を投げなくなった退行も失敗になります。広すぎる catch で別の例外まで成功と見なさないようにします。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-best-practices.html"
  },
  "131": {
    "explanation": "Visualforce ページの HTML を Apex テストで行カバレッジ測定するのではなく、画面機能を担う Apex カスタムコントローラーにテストを作ります。",
    "detail": "例えばボタンが save() を呼ぶなら、テストから直接 save() を呼び、変更後のレコード、遷移先、エラー時のメッセージを確認します。画面描画や実際の操作確認は別途行います。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-error-handling.html"
  },
  "137": {
    "explanation": "Partial Copy と Full はいずれも本番の設定と業務データを複製でき、Sandbox テンプレートを利用できます。Partial Copy ではテンプレートが必須で、Full では任意です。",
    "detail": "Partial Copy はサンプルと上限付き、Full は本番の全業務データもコピーできます。『より頻繁に更新』は両方の共通点ではなく、最短更新間隔は Partial Copy 5日、Full 29日です。",
    "link": "https://help.salesforce.com/s/articleView?id=sf.data_sandbox_environments.htm&language=ja&type=5"
  },
  "145": {
    "explanation": "ソース主導で異なる組織構成を作り、各開発者が期間限定で独立作業する要件にはスクラッチ組織が合います。Dev Hub で管理し、構成ファイルとバージョン管理されたメタデータから作成します。",
    "detail": "例えば機能 A を有効にした定義と無効にした定義で別々の環境を作り、同じ Git ソースを配置して動きを比較できます。本番を元にしたデータ複製が目的なら Sandbox が別候補です。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_create_scratch.html"
  },
  "148": {
    "explanation": "ログレベルはカテゴリ単位で累積され、FINE は同カテゴリの DEBUG、INFO、WARN、ERROR も含みます。ユーザー・Apex クラス・トリガーに追跡を設定でき、システムデバッグログの保持は24時間です。",
    "detail": "現行公式では1ログは20 MBまでで、監視デバッグログの保持は7日です。システムログの24時間と混同しないようにします。頻繁に発火するトリガーに詳細レベルを付ける場合はログ量にも注意します。",
    "link": "https://help.salesforce.com/s/articleView?id=code_viewing_log_details.htm&language=en_US&type=5"
  },
  "158": {
    "explanation": "同じテストクラス内で共通の取引先、取引先責任者、商品、納入商品を使うなら、static void の @TestSetup で関連データを一度作ります。個々のテストは必要なレコードを取得し、ケース種別など対象条件だけを変えます。",
    "detail": "あるテストで納入商品の状態を変えても、次のテストには変更が引き継がれません。Test.startTest の前にデータを作る手法は実行リミットの切り分けに有効ですが、それだけでは準備の重複をなくせません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-testsetup-using.html"
  },
  "175": {
    "explanation": "Dev Hub は、スクラッチ組織の作成・管理を行う Salesforce 組織で有効にする機能です。スクラッチ組織自身や Sandbox を Dev Hub と呼ぶわけではありません。",
    "detail": "CLI を利用する段階では Dev Hub に認証し、スクラッチ組織を作るコマンドにその管理元を指定できます。管理元と、ソースを配置して試す作業用組織を別に考えます。",
    "link": "https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-setup-enable-devhub.html"
  },
  "181": {
    "explanation": "Partial Copy は最短5日で更新でき、データストレージは固定の5 GBです。Full は最短29日で、データストレージ枠は本番組織と同じです。",
    "detail": "『Full に上限がない』という意味ではありません。この問題の上限は Partial Copy に固有の固定枠を指すと解釈します。Partial Copy はメタデータだけでなくテンプレートで定義したサンプルデータも含みます。",
    "link": "https://help.salesforce.com/s/articleView?id=sf.data_sandbox_environments.htm&language=ja&type=5"
  },
  "183": {
    "explanation": "開発者コンソールの Tests と設定の［Apex テスト実行］から、Apex テストを実行し、実行ごとの合否と失敗情報を確認できます。",
    "detail": "すべて合格したかを見るなら、意図したテスト範囲が実行済みか確認してから結果を見ます。コードカバレッジが75%以上であることと、すべてのテストが成功することは別です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-apex.html"
  },
  "191": {
    "explanation": "入力規則を満たす取引先の作成を、共通のデータファクトリ、または静的リソースの CSV を読み込む共通処理に集約します。どちらもテスト内でデータを生成でき、既存業務レコードの状態に依存しません。",
    "detail": "例えば『業種が必須』になったら、正常系のファクトリや共通 CSV に一つ値を追加します。規則違反を検証する異常系だけは、その項目を個別に空にしてエラーをアサートできます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/apex-testing-load-data.html"
  },
  "197": {
    "explanation": "アサーションは、コードを実行した事実ではなく、観測された結果が期待どおりかを確認します。コードカバレッジはテストが通過した本番コードの行の割合で、検証の正しさ自体は測りません。",
    "detail": "例えばトリガーの実行で100%になっても、設定すべき項目値が間違っていては不具合です。保存後にレコードを再取得し、期待値を Assert.areEqual などで検証します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-best-practices.html"
  },
  "201": {
    "explanation": "変更セットは、同じ本番組織から作成された Sandbox と本番、または同じ本番に属する Sandbox 同士で利用できます。受信側が送信元からの変更アップロードを許可していることが必要です。",
    "detail": "例えば開発 Sandbox から結合テスト Sandbox、結合テスト Sandbox から本番は対象になり得ます。独立した Developer Edition 組織は本番に関連付く Sandbox ではありません。",
    "link": "https://help.salesforce.com/s/articleView?id=sf.changesets_about_connection.htm&language=en_US&type=5"
  },
  "204": {
    "explanation": "この設問のインストール・アンインストールに該当する権限は［AppExchange パッケージのダウンロード］です。パッケージライセンスの管理は導入済み製品のライセンス運用で用途が異なります。",
    "detail": "公開のためのアップロードや作成に関する権限と、利用側の組織でパッケージを導入・削除する権限を分けて考えます。実際の削除では依存コンポーネントも影響します。",
    "link": "https://help.salesforce.com/s/articleView?id=sf.distribution_managing_packages.htm&language=en_US&type=5"
  },
  "205": {
    "explanation": "まず設定の［Apex ジョブ］で対象バッチを特定し、状態、処理済みバッチ数、エラー概要を確認します。いきなりジョブを無効にしたり、サイズを変えたりするより、どこで失敗したかを確認するのが先です。",
    "detail": "先頭の execute が失敗したのか、複数バッチの途中でタイムアウトしたのかを分けます。必要に応じて該当時刻の詳細なデバッグログを別画面で調べ、SOQL やバッチサイズなどを見直します。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/asynchronous_apex/async_apex_monitoring"
  },
  "209": {
    "explanation": "ヘルパークラスを直接呼ぶテストでは、その呼び出し元であるトリガーの行は通りません。全体が81%でも各トリガーにカバレッジが必要なので、このトリガーのカバレッジがゼロなら通常の本番デプロイは失敗します。",
    "detail": "テストで取引先責任者を insert すれば before insert トリガーが起動します。そのうえで、項目の値などトリガーの結果を検証します。アサーションは品質のために重要ですが、この失敗の直接の理由ではありません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-tests.html"
  },
  "213": {
    "explanation": "private メソッドをテストから直接呼ぶ必要がある場合は、そのメソッドに @TestVisible を付けます。通常の利用コードからは private のままで、テストコードだけにアクセスを許します。",
    "detail": "公開メソッドを通して結果を検証できるなら、その方法を先に検討します。@TestSetup はデータ準備、SeeAllData は既存組織データへのアクセス設定で、どちらも private の可視性を変えません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-testvisible.html"
  },
  "228": {
    "explanation": "同じテストクラス内で共通の取引先、取引先責任者、商品、納入商品を使うなら、static void の @TestSetup で関連データを一度作ります。個々のテストは必要なレコードを取得し、ケース種別など対象条件だけを変えます。",
    "detail": "あるテストで納入商品の状態を変えても、次のテストには変更が引き継がれません。Test.startTest の前にデータを作る手法は実行リミットの切り分けに有効ですが、それだけでは準備の重複をなくせません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-testsetup-using.html"
  },
  "245": {
    "explanation": "@TestSetup のデータはクラス内の全テストメソッドより先に一度挿入し、各メソッドが同じ初期状態を使います。SeeAllData=true のクラスやメソッドがある場合は、そのクラスで @TestSetup を使えません。",
    "detail": "各テスト中に共通レコードを更新しても構いません。変更は他のテストメソッドに伝わりません。テストメソッドごとに setup メソッド本体が再実行されるわけではありません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-testsetup-using.html",
    "lesson": {
      "options": [
        {
          "reason": "共通データの挿入と共有方法を正しく述べています。"
        },
        {
          "reason": "共通レコードは各テストで更新できます。"
        },
        {
          "reason": "setup メソッド自体は各テストメソッドの直前に繰り返すわけではありません。"
        },
        {
          "reason": "クラスまたはメソッドが SeeAllData=true を使うと、そのクラスの test setup はサポートされません。"
        }
      ]
    }
  },
  "246": {
    "explanation": "Visualforce のカスタムコントローラーを試すときは、まず Test.setCurrentPage で対象ページを設定し、currentPage().getParameters().put で URL パラメータを用意してからコントローラーを生成します。",
    "detail": "たとえば初期 URL の input を読むコンストラクタなら、先に値を設定し、その後で save() を呼びます。返された PageReference の getUrl() と、必要なら保存内容もアサートします。PageReference は DML で挿入するレコードではありません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-error-handling.html"
  },
  "247": {
    "explanation": "設問の前提どおり SOQL が QueryException を投げれば、独自の CustomException ではなく QueryException の catch が選ばれます。その後に finally が実行されます。",
    "detail": "該当する System.debug は順に Querying Accounts. → Query Exception. → Done. です。ここで数えているのは設問の debug 出力で、ログには設定次第で他のイベントも記録されます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-statements.html"
  },
  "264": {
    "explanation": "ソース主導で異なる組織構成を作り、各開発者が期間限定で独立作業する要件にはスクラッチ組織が合います。Dev Hub で管理し、構成ファイルとバージョン管理されたメタデータから作成します。",
    "detail": "例えば機能 A を有効にした定義と無効にした定義で別々の環境を作り、同じ Git ソースを配置して動きを比較できます。本番を元にしたデータ複製が目的なら Sandbox が別候補です。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_create_scratch.html"
  },
  "269": {
    "explanation": "Queueable の登録時に System.enqueueJob が返した ID を控え、その ID で AsyncApexJob をクエリするか、設定の［Apex ジョブ］で実行結果を確認します。",
    "detail": "SOQL なら Status、NumberOfErrors などを調べられます。Apex Flex キューは保留中の Batch Apex 用なので、Queueable の監視には使いません。原文の『求人』はここではジョブ画面の意味です。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/asynchronous_apex/async_apex_queueable"
  },
  "277": {
    "explanation": "private メソッドをテストから直接呼ぶ必要がある場合は、そのメソッドに @TestVisible を付けます。通常の利用コードからは private のままで、テストコードだけにアクセスを許します。",
    "detail": "公開メソッドを通して結果を検証できるなら、その方法を先に検討します。@TestSetup はデータ準備、SeeAllData は既存組織データへのアクセス設定で、どちらも private の可視性を変えません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-testvisible.html"
  },
  "279": {
    "explanation": "取引先が少なくとも1件取得され、操作が成功し、他の自動化で追加の DML が走らない前提なら、表示は 2, 150 です。SELECT は SOQL で、delete と Database.emptyRecycleBin が DML を各1文消費します。",
    "detail": "最初の値はこの時点までの DML 文数、2番目は同じトランザクションの上限です。取得行が10件でも、一覧をまとめて削除する文数が10になるわけではありません。結果が空や失敗の場合はこの前提と別です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-limits.html"
  },
  "281": {
    "explanation": "選択肢の中では Workbench の REST Explorer が、HTTP メソッドと REST のパスを指定してリクエストを送り、応答を表示するための機能です。パスだけではリクエストを構成しません。",
    "detail": "たとえば GET と REST のリソースを指定し、ステータスコードと応答本文を確認します。Salesforce は Workbench を保守していないため、公式の置換案では REST Explorer 相当の操作に Postman などの HTTP クライアントを案内しています。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.replacement_workbench_tools.htm&language=ja&type=5"
  },
  "306": {
    "explanation": "同じ Apex が匿名実行で成功しても、単体テストは既定で Sandbox の既存業務データを参照しないため、SOQL の結果や分岐が変わり得ます。これは提示条件から最も妥当な説明です。",
    "detail": "例えば固定の取引先名で SOQL を実行すると、匿名実行では1件見つかる一方でテストでは0件の場合があります。必要なレコードをテストで作成してから本番コードを呼びます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/apex-testing-data-access.html"
  },
  "313": {
    "explanation": "Sandbox へのスクリプト式デプロイを実行する中心は Salesforce CLI です。VS Code の統合ターミナルから同じ CLI スクリプトを起動できますが、独立した2つのデプロイ機構という意味ではありません。",
    "detail": "例えば sf project deploy start --target-org TestSandbox をスクリプトに置けば、ターミナルや CI から同じ操作を再現できます。変更セットと開発者コンソールは、この選択肢で問われる CLI スクリプトの実行手段ではありません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_deploy_start.html"
  },
  "319": {
    "explanation": "Visualforce のカスタムコントローラーを試すときは、まず Test.setCurrentPage で対象ページを設定し、currentPage().getParameters().put で URL パラメータを用意してからコントローラーを生成します。",
    "detail": "たとえば初期 URL の input を読むコンストラクタなら、先に値を設定し、その後で save() を呼びます。返された PageReference の getUrl() と、必要なら保存内容もアサートします。PageReference は DML で挿入するレコードではありません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-error-handling.html"
  },
  "320": {
    "explanation": "従来のワークフロールールでレコード項目を更新すると、同じ保存トランザクションで更新用の before と after トリガーがもう一度実行されます。この再実行だけを理由に、カスタム入力規則やフローまで同様に再実行されるわけではありません。",
    "detail": "ワークフロー条件を満たす取引先で保存を試し、トリガーの処理が2回通っても、関連レコードの二重作成や重複通知が起きないことをアサートします。別の処理が DML を発行する場合は別の経路として検証します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html",
    "lesson": {
      "options": [
        {
          "reason": "従来のワークフロー項目更新での再保存では、カスタム入力規則は再実行されません。"
        },
        {
          "reason": "ワークフロー項目更新で before update／after update がもう一度呼ばれ得ます。"
        },
        {
          "reason": "ワークフロールールの評価はこの保存の最終コミットより前です。"
        },
        {
          "reason": "ここで問うワークフローの再保存では同じフローはこの理由だけで再実行されません。別 DML による再発火とは別です。"
        }
      ]
    }
  },
  "322": {
    "explanation": "複数のテストクラスで再利用するのはテストレコードそのものではなく、そのデータを生成する共通テストユーティリティです。各クラスがファクトリを呼び、独立したテストの入力を作ります。",
    "detail": "例えば TestDataFactory.createAccount で有効な取引先を用意すると、必須項目が増えても生成処理を一か所直せます。@TestSetup 単独では、そのクラス内の各メソッドでの共有に限られます。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/apex_testing/apex_testing_data"
  },
  "328": {
    "explanation": "選択肢ではイベント監視の Login イベントが、対象ユーザーのログイン記録と時刻を事後に確認する手段です。必要な権限、ライセンスや利用できる履歴範囲は組織で確認します。",
    "detail": "最終日時だけであれば User.LastLoginDate、履歴一覧なら設定のログイン履歴も実務上の候補です。リアルタイム通知が必要という設問ではないため、カレンダーやデータ変更イベントを使う理由はありません。",
    "link": "https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-login.html"
  },
  "50": {
    "explanation": "設問は通信方式を指定していません。Apex の HttpRequest／Http.send で呼ぶ場合は HttpCalloutMock、WSDL2Apex 生成の SOAP スタブで呼ぶ場合は WebServiceMock を実装します。いずれも Test.setMock で事前登録します。",
    "detail": "HTTP なら 200 と応答ボディを返すモックで解析を確かめ、別のテストで 503 を返してエラー処理を確認できます。SOAP なら WSDL に対応する型の応答オブジェクトを設定します。",
    "takeaway": "「外部接続」というだけでは選べない。製品コードがどのコールアウト API を使うか確認する。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-httpcalloutmock.html",
    "lesson": {
      "options": [
        {
          "verdict": "SOAP の場合",
          "reason": "WSDL2Apex スタブの応答は WebServiceMock.doInvoke で設定します。"
        },
        {
          "verdict": "HTTP の場合",
          "reason": "HttpCalloutMock.respond で HttpResponse を返します。"
        },
        {
          "verdict": "対象外",
          "reason": "インターフェースは extends ではなく implements で実装します。"
        },
        {
          "verdict": "対象外",
          "reason": "HttpCalloutMock も継承するクラスではありません。"
        }
      ],
      "reading": [
        {
          "label": "HTTP コールアウトのテスト",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-httpcalloutmock.html"
        },
        {
          "label": "WSDL2Apex と SOAP のモック",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-wsdl2apex.html"
        }
      ]
    }
  },
  "121": {
    "explanation": "設問の「Filters」は旧 UI の呼び方です。現行 UI では、ユーザーのログを取得する追跡と、Apex クラス／トリガー別にログレベルを上書きする追跡を分けます。",
    "detail": "営業担当者の保存操作を調べるなら、まずその実行ユーザーに追跡期間を設定し、必要なら対象クラスのレベルだけ上げます。クラスのフラグ単独ではログを生成しません。",
    "takeaway": "ログを発生させる設定と、コード別の出力レベルを変える設定を混同しない。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.code_debug_log_classes_setup.htm&language=en_US&type=5",
    "lesson": {
      "options": [
        {
          "verdict": "旧画面での候補",
          "reason": "ユーザーのデバッグレベルを調整する旧画面の表現です。現行の設定では［デバッグログ］で対象ユーザーの追跡フラグを編集します。"
        },
        {
          "reason": "ユーザー名の表示自体はフィルター操作ではありません。"
        },
        {
          "reason": "詳細表示は取得済みログの閲覧で、次回ログの設定ではありません。"
        },
        {
          "verdict": "設定箇所",
          "reason": "クラスやトリガーの詳細から対象コードのログレベルを指定できます。"
        }
      ]
    }
  },
  "128": {
    "explanation": "@TestSetup はクラス内のテストメソッド群より前に共通レコードを一度作成し、各テストは同じ初期状態を使います。テストメソッドごとに setup 本体を実行し直すわけではありません。SeeAllData=true のクラスやメソッドとは併用できません。",
    "detail": "共通取引先をあるメソッドで更新しても、次のメソッドが SOQL で読み直すのは初期状態です。静的変数で setup 跨ぎの受け渡しをするのではなく、必要なレコードを各テストで検索します。",
    "takeaway": "共通レコードは一度準備。各テストで変更してよいが、変更はテストをまたがない。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-testsetup-using.html",
    "lesson": {
      "options": [
        {
          "verdict": "仕様に合う",
          "reason": "クラスまたはテストメソッドから SeeAllData=true を使う場合、TestSetup は使えません。"
        },
        {
          "verdict": "仕様に合う",
          "reason": "共通データは一度作成され、各テストメソッドから利用できます。"
        },
        {
          "verdict": "仕様と異なる",
          "reason": "各テストは共通レコードを更新・削除できます。変更は他のテストに引き継がれません。"
        },
        {
          "verdict": "読み方に注意",
          "reason": "公式の before any test method は『どのテストメソッドより先に』の意味です。『各メソッドの直前に毎回実行』と読むなら誤りです。"
        }
      ]
    }
  },
  "140": {
    "explanation": "本番の RunLocalTests／RunAllTestsInOrg では、実行したテストが成功し、Apex 全体で75%以上、各トリガーに何らかのカバレッジが必要です。RunSpecifiedTests では、デプロイ対象のクラス・トリガーそれぞれが75%以上です。",
    "detail": "全体が81%でも、新しいトリガーがテストで一度も動かなければ通常の基準を満たしません。逆に通常の基準が各クラス・各トリガーに個別に75%を求めるわけではありません。",
    "takeaway": "75%の分母はテストレベル次第。通常の各トリガー要件は「少なくとも一部」で、正確な固定1%ではない。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-tests.html",
    "lesson": {
      "options": [
        {
          "reason": "通常のデプロイで全トリガー個別75%を求めるわけではありません。"
        },
        {
          "verdict": "想定候補",
          "reason": "正確には各トリガーに何らかのカバレッジが必要で、公式は最低1.00%と定めていません。"
        },
        {
          "verdict": "想定候補",
          "reason": "通常はクラス・トリガーを合わせた全体の Apex カバレッジです。各コード単位ではありません。"
        },
        {
          "reason": "ユニットテストコード自体をカバレッジ対象として加算する計算ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Apex の基本カバレッジ条件",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-tests.html"
        },
        {
          "label": "指定テストでの個別カバレッジ条件",
          "href": "https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-deploy-run-specific-tests.html"
        }
      ]
    }
  },
  "157": {
    "explanation": "設定の Apex ジョブは future を含む非同期 Apex の監視先です。Apex Flex キューは実行枠を待っている Batch Apex の管理先で、future は入りません。",
    "detail": "future の失敗を探すなら Apex ジョブを確認します。バッチが Holding で順番待ちなら Flex キューで順序を確認し、実行結果は Apex ジョブで見ます。",
    "takeaway": "future だけを聞かれた場合に Flex キューは選ばない。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/asynchronous_apex/async_apex_monitoring",
    "lesson": {
      "options": [
        {
          "verdict": "future／バッチ",
          "reason": "非同期 Apex のステータスやエラーを確認する画面です。"
        },
        {
          "reason": "フロー実行を監視する場所で、Apex ジョブの一覧ではありません。"
        },
        {
          "reason": "ワークフロールールの待機アクション用で、Apex ジョブの状態を表示しません。"
        },
        {
          "verdict": "保留バッチのみ",
          "reason": "Apex Flex キューで扱うのは実行待ちのバッチで、future を含みません。"
        }
      ]
    }
  },
  "179": {
    "explanation": "組み込みの Test クラスのメソッドを選ぶなら Test.setCreatedDate と Test.loadData が想定候補です。future の結果のアサートも可能ですが、専用の『future の後にアサーションを作る』メソッドはありません。",
    "detail": "テストで作成した取引先を90日前の作成日にするなら Test.setCreatedDate、CSV から条件の異なる取引先を作成するなら Test.loadData を使います。future の場合は startTest と stopTest の間で呼び、stopTest の後に SOQL 等で結果をアサートします。",
    "takeaway": "テストデータを準備する API と、非同期結果を検証する手順を分ける。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-test.html",
    "lesson": {
      "options": [
        {
          "reason": "エラーの種類を無視する Apex 単体テスト用メソッドはありません。"
        },
        {
          "verdict": "手順としては可能",
          "reason": "Test.stopTest 後に通常の Assert メソッドを使います。選択肢の意味しだいで候補になるため、設問は曖昧です。"
        },
        {
          "reason": "Test.setCreatedDate はテストで作成済みのレコードの作成日時を変更できます。"
        },
        {
          "reason": "デバッガの機能で、テストコードから呼ぶデータ準備メソッドではありません。"
        },
        {
          "reason": "静的リソースに登録した CSV の行を Test.loadData で挿入できます。"
        }
      ]
    }
  },
  "216": {
    "explanation": "既存データの内容が必要なら、CSV の写しを Test.loadData で挿入するか、SeeAllData=true で元の組織レコードを参照します。ただし後者は、対象の組織に実際にデータが存在することが前提です。",
    "detail": "テストが価格条件さえ再現すればよいなら、専用のファクトリでも必要な件数と価格条件を生成できます。元のレコードと同じ値が必須なら、ファクトリにもその値を別途与える必要があります。",
    "takeaway": "データの『参照を許す』ことと、どの組織でも『必要なレコードの存在を保証する』ことは別。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-test.html",
    "lesson": {
      "options": [
        {
          "verdict": "想定候補",
          "reason": "静的リソースの CSV の行をテスト中に挿入できます。既存レコードそのものではなく写しです。"
        },
        {
          "reason": "without sharing の変更では単体テストの組織データ隔離は解除できません。"
        },
        {
          "verdict": "想定候補",
          "reason": "SeeAllData=true なら既存の業務データを参照できますが、件数・値の変化に弱く、対象組織に存在しなければ保証できません。"
        },
        {
          "verdict": "テストデータなら可能",
          "reason": "ファクトリで代表的な価格条件を再現できます。元の既存データそのものを参照する方法ではありません。"
        }
      ]
    }
  },
  "272": {
    "explanation": "選択肢だけでは指定された2つを選べません。通常の本番 Apex デプロイでは、テストが成功し、全体で75%以上、各トリガーに何らかのカバレッジが必要です。後者に当たる選択肢がありません。",
    "detail": "全体が75%以上でも、Apex トリガーで実行された行が一つもなければ通常の条件を満たしません。RunSpecifiedTests ではデプロイ対象の各クラス・トリガー単位で75%が必要です。",
    "takeaway": "問題文に足りない選択肢を推測して正解扱いせず、実際のデプロイ条件を押さえる。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-tests.html",
    "lesson": {
      "options": [
        {
          "verdict": "該当",
          "reason": "Apex 全体に対する通常の要件です。"
        },
        {
          "reason": "すべてのカスタムオブジェクトを『開発中』以外にする一般条件はありません。"
        },
        {
          "reason": "すべてのフローに1%という標準要件はありません。Apex の各トリガーの条件と混同しないようにします。"
        }
      ],
      "reading": [
        {
          "label": "Apex の基本カバレッジ条件",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-tests.html"
        },
        {
          "label": "指定テストでの個別カバレッジ条件",
          "href": "https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-deploy-run-specific-tests.html"
        }
      ]
    }
  },
  "295": {
    "explanation": "選択肢だけが収録されています。API 24.0 以降の Apex テストでは通常、既存の業務レコードは見えません。一部の設定情報は隔離中でも参照できます。SeeAllData=true はクラスまたはメソッドでアクセスを広げられます。",
    "detail": "クラスを SeeAllData=true にしたうえで一つのメソッドだけ false にしてもそのアクセスを閉じられません。商品テストでは Product2 と PricebookEntry を作り、標準価格表の ID が必要なら Test.getStandardPricebookId() を使います。",
    "takeaway": "組織データの可視性と、テストが必要な入力データを自分で作ることを分ける。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/apex-testing-seealldata-using.html",
    "lesson": {
      "options": [
        {
          "verdict": "仕様に合う",
          "reason": "クラスが false でも、メソッドの true でそのメソッドのアクセスを広げられます。"
        },
        {
          "verdict": "仕様に合う",
          "reason": "クラスが true の場合、メソッドに false を指定しても無視されます。"
        },
        {
          "verdict": "仕様と異なる",
          "reason": "@IsTest のテストクラスは組織の Apex コード容量の集計対象外です。"
        },
        {
          "verdict": "仕様と異なる",
          "reason": "既存商品や価格表を一律に参照できるわけではありません。標準価格表の ID は専用の Test メソッドで取得します。"
        },
        {
          "verdict": "仕様に合う",
          "reason": "Profile は一部の設定情報として、テストデータ隔離中も参照できます。"
        }
      ],
      "reading": [
        {
          "label": "SeeAllData の範囲",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/apex-testing-seealldata-using.html"
        },
        {
          "label": "標準価格表 ID などの Test メソッド",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-test.html"
        }
      ]
    }
  },
  "296": {
    "explanation": "設問は通信方式を指定していません。Apex の HttpRequest／Http.send で呼ぶ場合は HttpCalloutMock、WSDL2Apex 生成の SOAP スタブで呼ぶ場合は WebServiceMock を実装します。いずれも Test.setMock で事前登録します。",
    "detail": "HTTP なら 200 と応答ボディを返すモックで解析を確かめ、別のテストで 503 を返してエラー処理を確認できます。SOAP なら WSDL に対応する型の応答オブジェクトを設定します。",
    "takeaway": "「外部接続」というだけでは選べない。製品コードがどのコールアウト API を使うか確認する。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-httpcalloutmock.html",
    "lesson": {
      "options": [
        {
          "verdict": "SOAP の場合",
          "reason": "WSDL2Apex スタブの応答は WebServiceMock.doInvoke で設定します。"
        },
        {
          "verdict": "HTTP の場合",
          "reason": "HttpCalloutMock.respond で HttpResponse を返します。"
        },
        {
          "verdict": "対象外",
          "reason": "インターフェースは extends ではなく implements で実装します。"
        },
        {
          "verdict": "対象外",
          "reason": "HttpCalloutMock も継承するクラスではありません。"
        }
      ],
      "reading": [
        {
          "label": "HTTP コールアウトのテスト",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-httpcalloutmock.html"
        },
        {
          "label": "WSDL2Apex と SOAP のモック",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-wsdl2apex.html"
        }
      ]
    }
  },
  "301": {
    "explanation": "Lightning のホームに Paused Flow Interviews コンポーネントが配置されていれば、参照権限のある一時停止中の実行を確認できます。失敗と一時停止の両方を管理する場所は、利用可能な場合は Automation アプリの［Monitor］です。",
    "detail": "顧客対応の途中で止めた画面フローを再開するときは、一時停止中の実行を探します。失敗原因を監視する場合は同じ『ホーム』ではなく、監視タブの失敗一覧を探します。",
    "takeaway": "ホームへの配置は組織のページ構成次第。『一時停止』と『失敗』も同じ状態ではない。",
    "link": "https://help.salesforce.com/s/articleView?id=sf.flow_pause_cmp.htm&language=en_US&release=246.10.0&type=5",
    "lesson": {
      "options": [
        {
          "verdict": "配置済みなら候補",
          "reason": "ホームで一時停止中の実行を確認できますが、失敗を含む一律の一覧ではありません。"
        },
        {
          "reason": "一般的な監視先はホームの標準コンポーネントや監視画面です。任意のレコードに標準関連リストがあることを前提にできません。"
        },
        {
          "reason": "Apex Flex キューは保留中の Batch Apex 用です。"
        },
        {
          "reason": "ログは実行履歴の調査用で、一時停止されたインタビューを探して管理する標準一覧ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Lightning ホームの表示を準備する",
          "href": "https://help.salesforce.com/s/articleView?id=sf.flow_pause_cmp.htm&language=en_US&release=246.10.0&type=5"
        },
        {
          "label": "Automation アプリで監視する",
          "href": "https://help.salesforce.com/s/articleView?id=platform.automate_ala_monitor.htm&language=en_US&type=5"
        }
      ]
    }
  },
  "318": {
    "explanation": "Flow Builder の一般的なデバッグでは、一時停止または待機に達すると終了し、レコード型の一般入力変数へ値は指定できません。DML が戻るのはロールバックモードであり、通常のデバッグで必ずロールバックされるわけではありません。",
    "detail": "レコードトリガーフローでデバッグ対象の起点レコードを選べることは、一般のレコード型入力変数に値を手入力できることとは別です。外部呼び出しが一律停止する、またはロールバックで外部副作用も戻ると考えないでください。",
    "takeaway": "通常デバッグとロールバックモードを区別します。方式が指定されていない設問では、常にDMLが戻るとは判断できません。",
    "link": "https://help.salesforce.com/s/articleView?id=flow_considerations_troubleshooting.htm&language=en_US&type=5",
    "lesson": {
      "options": [
        {
          "verdict": "一般則では誤り",
          "reason": "デバッグでは処理が実行される場合があり、外部呼び出しが常に無効になるわけではありません。"
        },
        {
          "verdict": "仕様に合う",
          "reason": "一時停止を選ぶか Wait 要素に達すると、フローが閉じてデバッグが終了します。"
        },
        {
          "verdict": "一般入力について仕様に合う",
          "reason": "公式ではレコード型・コレクション型の入力値は指定できません。起点レコード選択とは別です。"
        },
        {
          "verdict": "ロールバックモードに限定",
          "reason": "通常のデバッグでロールバックを選ばないと、DML が実行されます。"
        }
      ]
    }
  },
  "3": {
    "explanation": "対象オブジェクトの standardController を <apex:page> に指定します。商談なら standardController=\"Opportunity\" です。別のロジックが要るときにだけ extensions を追加します。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers",
    "lesson": {
      "primer": "標準の［表示］ボタンから既存の1レコードを表示する画面を置き換える話です。リスト画面で複数レコードを扱う場面とは別です。",
      "why": "対象オブジェクトの standardController を <apex:page> に指定します。商談なら standardController=\"Opportunity\" です。別のロジックが要るときにだけ extensions を追加します。",
      "options": [
        {
          "reason": "一覧のページ送り向けです。特定の商談1件を表示する標準アクションには不要です。"
        },
        {
          "reason": "拡張クラスに標準コントローラーを受け取るコンストラクターを置くことはできますが、標準アクション上書きにその拡張は必須ではありません。"
        },
        {
          "reason": "商談型の変数を作るだけでは、標準の［表示］動作の対象レコードとは結び付きません。"
        },
        {
          "reason": "商談IDを受け取る商談の標準コントローラーが、1件のデータを画面に提供します。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce 標準コントローラーを使用する",
          "href": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers"
        }
      ],
      "code": "<apex:page standardController=\"Opportunity\"> ... </apex:page>",
      "codeLabel": "構文例"
    }
  },
  "4": {
    "explanation": "URLなら宛先への遷移、Visualforce ページならカスタム画面を開けます。公式の全選択肢はこの2つに限りませんが、旧方式の JavaScript ボタンは Lightning Experience では利用できません。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.defining_custom_links_fields.htm&language=en_US&type=5",
    "lesson": {
      "primer": "カスタムボタンの表示場所ではなく、ボタンを押した後に何を開くかを選ぶ Content Source の問題です。",
      "why": "URLなら宛先への遷移、Visualforce ページならカスタム画面を開けます。公式の全選択肢はこの2つに限りませんが、旧方式の JavaScript ボタンは Lightning Experience では利用できません。",
      "options": [
        {
          "reason": "Visualforce ページはコンテンツソースとして選択できます。必要なら適切な標準コントローラーも設定します。"
        },
        {
          "reason": "静的リソースは画像やCSSなどの配布用です。ボタン設定のコンテンツソース名ではありません。"
        },
        {
          "reason": "URLはコンテンツソースとして選択できます。"
        },
        {
          "reason": "Chatter ファイルはコンテンツソースの種類として選べません。"
        },
        {
          "reason": "Lightning ページを使う設計は可能でも、ここで尋ねているカスタムボタンの設定項目とは別です。"
        }
      ],
      "reading": [
        {
          "label": "カスタムボタンとリンクの Content Source",
          "href": "https://help.salesforce.com/s/articleView?id=platform.defining_custom_links_fields.htm&language=en_US&type=5"
        }
      ]
    }
  },
  "8": {
    "explanation": "レコード作成のクイックアクション設定でフィード項目を作る方法を優先します。利用できる項目はアクションやオブジェクトにより異なり、公式手順では対象オブジェクトのフィード追跡と All Related Objects の条件も確認します。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&language=en_US&type=5",
    "lesson": {
      "primer": "ほしいのは新規レコードの保存そのものではなく、作成アクションを使ったときにフィード項目も出すことです。",
      "why": "レコード作成のクイックアクション設定でフィード項目を作る方法を優先します。利用できる項目はアクションやオブジェクトにより異なり、公式手順では対象オブジェクトのフィード追跡と All Related Objects の条件も確認します。",
      "options": [
        {
          "reason": "標準のアクション設定で、作成に伴うフィード項目を出せます。"
        },
        {
          "reason": "ケース用のフィードに限った設定では、一般のレコード作成アクションの要件を説明できません。"
        },
        {
          "reason": "標準設定で足りるため、追加のワークフロールールは不要です。"
        },
        {
          "reason": "標準で足りるのにトリガーを追加すると、アクション以外からの作成でも動く設計になり得ます。"
        }
      ],
      "reading": [
        {
          "label": "オブジェクト固有のクイックアクションの作成",
          "href": "https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&language=en_US&type=5"
        }
      ]
    }
  },
  "11": {
    "explanation": "Visualforce の差し込み式 {!Contact.Account.Name} で、Contact → Account の参照関係 → Account.Name をたどれます。カスタム参照関係では通常、式で関係名（例：Parent__r）を使います。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers",
    "lesson": {
      "primer": "1件の取引先責任者の画面に、その人が所属する親の取引先名を表示します。子のレコードから、取引先への参照を1つたどるだけです。",
      "why": "Visualforce の差し込み式 {!Contact.Account.Name} で、Contact → Account の参照関係 → Account.Name をたどれます。カスタム参照関係では通常、式で関係名（例：Parent__r）を使います。",
      "options": [
        {
          "reason": "Visualforceマークアップに直接SOQLを書く必要はありません。Apexで別途問い合わせる要件でもありません。"
        },
        {
          "reason": "標準コントローラーから現在のレコードと参照先を差し込み式で読み出せます。"
        },
        {
          "reason": "1ページの標準コントローラーに別の標準コントローラーを追加する必要はありません。"
        },
        {
          "reason": "積み上げ集計は主従関係の親側で子を集計する用途です。子から親の名前を表示する向きとは逆です。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce 標準コントローラーと差し込み項目",
          "href": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers"
        }
      ]
    }
  },
  "15": {
    "explanation": "データ操作を行う Apex／JavaScript と、標準アクションやデータアクセスを提供する StandardController は、この場面で処理の流れを担います。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers",
    "lesson": {
      "primer": "MVC はデータ（Model）、見せ方（View）、操作を受けてデータと画面をつなぐ処理（Controller）を区別します。プログラミング言語の名前だけでなく、コードの役割を見ます。",
      "why": "データ操作を行う Apex／JavaScript と、標準アクションやデータアクセスを提供する StandardController は、この場面で処理の流れを担います。",
      "options": [
        {
          "reason": "見た目を整えるCSSや画像は表示側の資材です。"
        },
        {
          "reason": "データの取得や更新を判断し実行するコードは制御側に該当します。"
        },
        {
          "reason": "標準の保存や取消などを処理するため、Visualforceから呼ぶ組み込みコントローラーです。"
        },
        {
          "reason": "メニューを表示するだけなら表示側です。JavaScriptというだけでコントローラーにはなりません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce の MVC と標準コントローラー",
          "href": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers"
        }
      ]
    }
  },
  "18": {
    "explanation": "ここでは画面内のSVGです。静的リソースへ登録 → JavaScriptから @salesforce/resourceUrl でインポート → getterが参照先を返す → HTMLで使う、が選択肢に対応します。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/use-svg-in-component.html",
    "lesson": {
      "primer": "ユーザー画面の中にアイコンとして表示する SVG と、アプリケーションビルダーで部品名の横に表示されるカスタムアイコンは用途が違います。",
      "why": "ここでは画面内のSVGです。静的リソースへ登録 → JavaScriptから @salesforce/resourceUrl でインポート → getterが参照先を返す → HTMLで使う、が選択肢に対応します。",
      "options": [
        {
          "reason": "SVGを Salesforce 静的リソースとして登録します。コンポーネントのテンプレートに直接ファイルをインポートするわけではありません。"
        },
        {
          "reason": "HTML 側は JavaScript の公開された値を差し込みます。この方式では getter から得た SVG リソースの参照先を使います。"
        },
        {
          "reason": "コンテンツアセットは別の仕組みです。この公式のSVG参照手順では静的リソースを使います。"
        },
        {
          "reason": "@salesforce/resourceUrl のインポートは JavaScript モジュールで行い、HTML から直接インポートしません。"
        },
        {
          "reason": "JavaScript でリソースのURLを取り込み、必要に応じて対象の SVG 内のシンボルを指す参照を getter で作ります。"
        }
      ],
      "reading": [
        {
          "label": "LWC 開発者ガイド：SVG リソース",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/use-svg-in-component.html"
        }
      ]
    }
  },
  "21": {
    "explanation": "独立するライブラリは別々の ltng:require タグで並行に読み込み、依存するものは同じタグの中に必要な順で列挙します。準備が必要な処理は afterScriptsLoaded から呼びます。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/js-libs-platform.html",
    "lesson": {
      "primer": "Aura コンポーネントで外部製のライブラリを使う問題です。外部製と、外部サイトから直接取得することは別です。",
      "why": "独立するライブラリは別々の ltng:require タグで並行に読み込み、依存するものは同じタグの中に必要な順で列挙します。準備が必要な処理は afterScriptsLoaded から呼びます。",
      "options": [
        {
          "reason": "ドキュメントへの添付ではなく、静的リソースにアップロードしたライブラリを使います。"
        },
        {
          "reason": "同じスクリプトを複数の ltng:require から指定しても、この仕組みでは重複ロードを避けます。"
        },
        {
          "reason": "同じタグに記述したスクリプトは指定順に読み込まれるため、依存先を先に指定できます。"
        },
        {
          "reason": "相互依存のないグループごとに別のタグを使うのが並行ロードの手順です。"
        },
        {
          "reason": "Lightning のコンテンツセキュリティポリシーに従い、外部サイト上のスクリプトを直接指定する代わりに静的リソースへ登録します。"
        }
      ],
      "reading": [
        {
          "label": "Aura で外部 JavaScript ライブラリを使用する",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/js-libs-platform.html"
        }
      ]
    }
  },
  "22": {
    "explanation": "getter は値をページに渡します。Visualforce は getter/setter を呼ぶ順番や回数を保証しないので、「先に別の getter が動いていること」を前提にしません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-methods.html",
    "lesson": {
      "primer": "画面に値を出すのは getter、入力を受け取るのは setter です。処理を実行するボタンは別のアクションメソッドにつながります。",
      "why": "getter は値をページに渡します。Visualforce は getter/setter を呼ぶ順番や回数を保証しないので、「先に別の getter が動いていること」を前提にしません。",
      "options": [
        {
          "reason": "この記述だけでは具体的ではありません。ページ入力を受ける仕組みは setter です。"
        },
        {
          "reason": "通常のページ参照のために常に global にする必要はありません。"
        },
        {
          "reason": "呼び出し順は保証されません。複数回呼ばれても同じリクエストの状態を壊さないようにします。"
        },
        {
          "reason": "getter は、差し込み式などが画面に表示する値をコントローラーから返します。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce の getter と setter",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-methods.html"
        }
      ]
    }
  },
  "28": {
    "explanation": "文字列を子の表示や状態に渡すなら子の @api プロパティに設定し、子に処理をさせたい場合は子の @api メソッドに引数を渡します。どちらも子が公開したインターフェースを使います。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/create-javascript-methods.html",
    "lesson": {
      "primer": "親が子に「こんにちは」という値を渡す場面です。一方で子のボタンが押されたことを親に知らせる場合とは、情報の向きが逆です。",
      "why": "文字列を子の表示や状態に渡すなら子の @api プロパティに設定し、子に処理をさせたい場合は子の @api メソッドに引数を渡します。どちらも子が公開したインターフェースを使います。",
      "options": [
        {
          "reason": "通常の親子データフローは「子から親へ通知」がイベントです。親から子に値をセットするのに選ぶのは公開プロパティです。"
        },
        {
          "reason": "子が @api で明示的に公開したメソッドを、親が子の要素を参照して呼び出せます。"
        },
        {
          "reason": "同じ画面の部品間で文字列を渡すだけなら、サーバー側の Apex を経由する必要はありません。"
        },
        {
          "reason": "子側で @api にしたプロパティは、親のテンプレートの属性から値を設定できます。"
        }
      ],
      "reading": [
        {
          "label": "LWC：子コンポーネントの公開メソッド",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/create-javascript-methods.html"
        }
      ]
    }
  },
  "33": {
    "explanation": "Visualforce に standardController=\"Contact\" と recordSetVar を指定すると標準リストコントローラーとして動きます。それだけで自分のレコードに限定されるわけではないので、所有者を「自分」に絞った利用可能なリストビューを組み合わせます。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-sosc-list-views.html",
    "lesson": {
      "primer": "Lightning ページは外枠で、中に埋め込む Visualforce が一覧を組み立てます。要件には「Contact を複数件表示」と「所有者が現在のユーザーのものに絞る」という別々の条件があります。",
      "why": "Visualforce に standardController=\"Contact\" と recordSetVar を指定すると標準リストコントローラーとして動きます。それだけで自分のレコードに限定されるわけではないので、所有者を「自分」に絞った利用可能なリストビューを組み合わせます。",
      "options": [
        {
          "reason": "recordSetVar を使わない標準コントローラーは基本的に画面対象の1件を扱います。"
        },
        {
          "reason": "Lightning ページに埋め込んでも、Visualforce の一覧用コントローラーの種類は変わりません。"
        },
        {
          "reason": "Contact のリスト表示とリストビューのフィルターを使えるため、一覧のためだけに独自SOQLを追加せずに済みます。"
        },
        {
          "reason": "独自Apexで作ることはできますが、標準で満たせるなら不要なコードが増えるため、設問の条件に合いません。"
        }
      ],
      "reading": [
        {
          "label": "標準リストコントローラーとリストビュー",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-sosc-list-views.html"
        }
      ],
      "code": "<apex:page standardController=\"Contact\" recordSetVar=\"contacts\"> ... </apex:page>",
      "codeLabel": "構文例"
    }
  },
  "35": {
    "explanation": "再利用可能な Lightning 部品を作り、対応する場所とフォームファクターで使えるため、端末ごとに画面を一から作り直さずにすみます。ただし画面幅、タッチ操作や利用可能なAPIの違いは確認します。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html",
    "lesson": {
      "primer": "一度作った入力部品を、対応するデスクトップ画面とモバイル画面で使い回せるか、という開発効率の問題です。",
      "why": "再利用可能な Lightning 部品を作り、対応する場所とフォームファクターで使えるため、端末ごとに画面を一から作り直さずにすみます。ただし画面幅、タッチ操作や利用可能なAPIの違いは確認します。",
      "options": [
        {
          "reason": "同じ部品を対象デバイスで再利用できる点がフレームワークの利点です。"
        },
        {
          "reason": "ソースの履歴やブランチ管理は Git などの別の機能です。"
        },
        {
          "reason": "コードレビューの基準を作ることはチームの開発プロセスであり、UIフレームワークの役割ではありません。"
        },
        {
          "reason": "アジャイルの進め方を強制する仕組みではありません。"
        }
      ],
      "reading": [
        {
          "label": "Lightning Aura Components の概要",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html"
        }
      ]
    }
  },
  "42": {
    "explanation": "apex:message はエラーを画面に表示する部品を指定しています。Apex側では DmlException を捕捉して ApexPages.addMessages(e) で画面に渡します。特定の欄なら for で入力コンポーネントを指定した apex:message、ページ上部のエラーなら apex:messages や apex:pageMessages を使います。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-validation.html",
    "lesson": {
      "primer": "画面で「保存」を押す → ApexがDMLを実行 → 入力規則違反を受け取る → Visualforceで理由を表示、という流れです。表示部品を置くだけでは、独自コントローラーから画面への例外の受け渡しはできません。",
      "why": "apex:message はエラーを画面に表示する部品を指定しています。Apex側では DmlException を捕捉して ApexPages.addMessages(e) で画面に渡します。特定の欄なら for で入力コンポーネントを指定した apex:message、ページ上部のエラーなら apex:messages や apex:pageMessages を使います。",
      "options": [
        {
          "reason": "try/catch は必要になり得ますが、独自の例外クラスは不要です。DMLで返る例外を捕捉し、メッセージを画面に渡します。"
        },
        {
          "reason": "コントローラー属性に文章を持つだけでは、入力規則違反が自動で表示されません。"
        },
        {
          "reason": "upsert は保存方法の一つです。入力規則で失敗する点も、画面へエラーを渡す必要がある点も同じです。"
        },
        {
          "reason": "項目エラーをその欄の近くに表示する部品です。対象の入力欄を for で指定し、独自コントローラーからエラーを渡します。"
        }
      ],
      "reading": [
        {
          "label": "入力規則とカスタムコントローラー",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-validation.html"
        }
      ],
      "code": "catch (DmlException e) { ApexPages.addMessages(e); return null; }",
      "codeLabel": "構文例"
    }
  },
  "46": {
    "explanation": "$Setup.設定API名.項目API名 で現在の実行コンテキストの有効値を読み取ります。ユーザー別の値があれば優先され、なければプロファイル、その次に組織の既定値です。ユーザー別設定を無視して必ずプロファイルの生データを取る構文ではありません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-setup.html",
    "lesson": {
      "primer": "Visualforce のページは同じでも、実行ユーザーのプロファイルごとに別のURLを表示したい場面です。",
      "why": "$Setup.設定API名.項目API名 で現在の実行コンテキストの有効値を読み取ります。ユーザー別の値があれば優先され、なければプロファイル、その次に組織の既定値です。ユーザー別設定を無視して必ずプロファイルの生データを取る構文ではありません。",
      "options": [
        {
          "reason": "Visualforce の $Setup に Instance[Profile.Id] は不要で、有効な差し込み構文でもありません。"
        },
        {
          "reason": "ドット記法で設定名と項目名を参照します。適用対象の選択は Salesforce が行います。"
        },
        {
          "reason": "プロファイルIDを添字で渡す必要はありません。"
        },
        {
          "reason": "この添字記法も $Setup の差し込み式の仕様ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce グローバル変数 $Setup",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-setup.html"
        }
      ],
      "code": "{!$Setup.Url_Settings__c.URL__c}",
      "codeLabel": "構文例"
    }
  },
  "48": {
    "explanation": "ヘルパーは再利用処理、コントローラーは操作の受付、レンダラーは既定の描画を変えたいときに使います。このファイル構成は Aura で、LWC には同じ区分のファイルはありません。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-bundle.html",
    "lesson": {
      "primer": "Auraのバンドルでは、画面構造を宣言するファイルと、JavaScript でイベント・処理・描画を記述するファイルが分かれています。",
      "why": "ヘルパーは再利用処理、コントローラーは操作の受付、レンダラーは既定の描画を変えたいときに使います。このファイル構成は Aura で、LWC には同じ区分のファイルはありません。",
      "options": [
        {
          "reason": "デザインは App Builder で編集可能な設定などを宣言するリソースです。"
        },
        {
          "reason": "JavaScript関数をまとめる場所です。コントローラーやレンダラーから呼べます。"
        },
        {
          "reason": "イベントに応答するクライアント側の JavaScript 関数を定義できます。"
        },
        {
          "reason": "既定の描画動作を上書きする場合に JavaScript を記述できます。"
        },
        {
          "reason": "見た目のCSSを記述するリソースで、JavaScript関数の置き場ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Aura コンポーネントバンドルのリソース",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-bundle.html"
        }
      ]
    }
  },
  "51": {
    "explanation": "Visualforce に standardController=\"Contact\" と recordSetVar を指定すると標準リストコントローラーとして動きます。それだけで自分のレコードに限定されるわけではないので、所有者を「自分」に絞った利用可能なリストビューを組み合わせます。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-sosc-list-views.html",
    "lesson": {
      "primer": "Lightning ページは外枠で、中に埋め込む Visualforce が一覧を組み立てます。要件には「Contact を複数件表示」と「所有者が現在のユーザーのものに絞る」という別々の条件があります。",
      "why": "Visualforce に standardController=\"Contact\" と recordSetVar を指定すると標準リストコントローラーとして動きます。それだけで自分のレコードに限定されるわけではないので、所有者を「自分」に絞った利用可能なリストビューを組み合わせます。",
      "options": [
        {
          "reason": "recordSetVar を使わない標準コントローラーは基本的に画面対象の1件を扱います。"
        },
        {
          "reason": "Lightning ページに埋め込んでも、Visualforce の一覧用コントローラーの種類は変わりません。"
        },
        {
          "reason": "Contact のリスト表示とリストビューのフィルターを使えるため、一覧のためだけに独自SOQLを追加せずに済みます。"
        },
        {
          "reason": "独自Apexで作ることはできますが、標準で満たせるなら不要なコードが増えるため、設問の条件に合いません。"
        }
      ],
      "reading": [
        {
          "label": "標準リストコントローラーとリストビュー",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-sosc-list-views.html"
        }
      ],
      "code": "<apex:page standardController=\"Contact\" recordSetVar=\"contacts\"> ... </apex:page>",
      "codeLabel": "構文例"
    }
  },
  "55": {
    "explanation": "ここでは画面内のSVGです。静的リソースへ登録 → JavaScriptから @salesforce/resourceUrl でインポート → getterが参照先を返す → HTMLで使う、が選択肢に対応します。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/use-svg-in-component.html",
    "lesson": {
      "primer": "ユーザー画面の中にアイコンとして表示する SVG と、アプリケーションビルダーで部品名の横に表示されるカスタムアイコンは用途が違います。",
      "why": "ここでは画面内のSVGです。静的リソースへ登録 → JavaScriptから @salesforce/resourceUrl でインポート → getterが参照先を返す → HTMLで使う、が選択肢に対応します。",
      "options": [
        {
          "reason": "コンテンツアセットは別の仕組みです。この公式のSVG参照手順では静的リソースを使います。"
        },
        {
          "reason": "JavaScript でリソースのURLを取り込み、必要に応じて対象の SVG 内のシンボルを指す参照を getter で作ります。"
        },
        {
          "reason": "SVGを Salesforce 静的リソースとして登録します。コンポーネントのテンプレートに直接ファイルをインポートするわけではありません。"
        },
        {
          "reason": "@salesforce/resourceUrl のインポートは JavaScript モジュールで行い、HTML から直接インポートしません。"
        },
        {
          "reason": "HTML 側は JavaScript の公開された値を差し込みます。この方式では getter から得た SVG リソースの参照先を使います。"
        }
      ],
      "reading": [
        {
          "label": "LWC 開発者ガイド：SVG リソース",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/use-svg-in-component.html"
        }
      ]
    }
  },
  "56": {
    "explanation": "<apex:includeLightning/> はライブラリの準備、$Lightning.use() は依存アプリの準備、$Lightning.createComponent() は準備後の描画です。実際には別途、IDを持つHTML要素を差し込み先にします。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/use-visualforce.html",
    "lesson": {
      "primer": "Visualforce ページは表示先、Lightning Out (beta) の依存アプリは使う部品の宣言、作成の呼び出しはそれを表示先へ差し込む役割です。",
      "why": "<apex:includeLightning/> はライブラリの準備、$Lightning.use() は依存アプリの準備、$Lightning.createComponent() は準備後の描画です。実際には別途、IDを持つHTML要素を差し込み先にします。",
      "options": [
        {
          "reason": "この名称は Lightning Components for Visualforce の公式手順では使いません。"
        },
        {
          "reason": "依存アプリを読み込むAPIです。このコールバックで部品の作成を呼びます。"
        },
        {
          "reason": "必要な部品と属性・描画先IDを指定して差し込みます。"
        },
        {
          "reason": "SLDSのスタイルを読み込むための別機能です。Lightning Out のランタイムを読み込むタグではありません。"
        },
        {
          "reason": "Visualforceで Lightning Components for Visualforce のライブラリを読み込むタグです。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce からの Lightning Out (beta) 利用",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/use-visualforce.html"
        }
      ]
    }
  },
  "59": {
    "explanation": "Aura のアプリケーションイベントはイベントオブジェクトの fire() を呼びます。LWCのブラウザー標準イベントは dispatchEvent() を使うため、混同しません。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/events-application-handling.html",
    "lesson": {
      "primer": "Auraのアプリケーションイベントは、発行側がイベントオブジェクトを用意して通知し、登録した受け手が受信する仕組みです。",
      "why": "Aura のアプリケーションイベントはイベントオブジェクトの fire() を呼びます。LWCのブラウザー標準イベントは dispatchEvent() を使うため、混同しません。",
      "options": [
        {
          "reason": "Aura のアプリケーションイベントの発行メソッドではありません。"
        },
        {
          "reason": "公式の呼び出しは fireEvent() ではなく fire() です。"
        },
        {
          "reason": "イベントオブジェクトに必要に応じて値を設定してから、fire() で発行します。"
        },
        {
          "reason": "登録と発行は別です。発行するコードではイベントオブジェクトの fire() を使います。"
        }
      ],
      "reading": [
        {
          "label": "Aura アプリケーションイベントを処理する",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/events-application-handling.html"
        }
      ]
    }
  },
  "66": {
    "explanation": "設定すべきものは .js-meta.xml の isExposed=true と lightning__RecordPage ターゲットです。原文のターゲット名には誤記があります。Account だけに限定する設定は別で、レコードページに置けるようにするだけなら必須ではありません。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags",
    "lesson": {
      "primer": "LWCのJavaScriptは部品の動き、.js-meta.xml は「管理者がどの種類のページにその部品を置けるか」を決める設定です。",
      "why": "設定すべきものは .js-meta.xml の isExposed=true と lightning__RecordPage ターゲットです。原文のターゲット名には誤記があります。Account だけに限定する設定は別で、レコードページに置けるようにするだけなら必須ではありません。",
      "options": [
        {
          "reason": "true 単独では設定になりません。<isExposed>true</isExposed> として公開します。"
        },
        {
          "reason": "作問意図はレコードページ用 target の追加です。選択肢の綴りは無効で、正しくは lightning__RecordPage です。"
        },
        {
          "reason": "Account のみを対象にする場合は targetConfig 内の objects に指定します。取引先ページで使えるようにするだけなら必須ではありません。"
        },
        {
          "reason": "これもそのままでは有効な値ではありません。先頭は小文字の lightning、下線は2本です。"
        }
      ],
      "reading": [
        {
          "label": "コンポーネント設定タグ",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags"
        },
        {
          "label": "レコードページターゲットと対象オブジェクト",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-record-page.html"
        }
      ],
      "code": "<isExposed>true</isExposed>\n<targets><target>lightning__RecordPage</target></targets>",
      "codeLabel": "構文例"
    }
  },
  "67": {
    "explanation": "Apexで SOQL を実行して必要な結果を返し、Lightning から @AuraEnabled 付きの公開メソッドを呼びます。UIに返す項目・件数を制限し、Apex側で共有や項目、オブジェクト権限を適切に適用します。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html",
    "lesson": {
      "primer": "Lightning 部品はブラウザー側で動きます。データベースに対する複雑な関連クエリの実行と権限チェックは、サーバー側へ渡します。",
      "why": "Apexで SOQL を実行して必要な結果を返し、Lightning から @AuraEnabled 付きの公開メソッドを呼びます。UIに返す項目・件数を制限し、Apex側で共有や項目、オブジェクト権限を適切に適用します。",
      "options": [
        {
          "reason": "フローは設定でレコード取得ができますが、任意の複雑な SOQL をフローノードに書いて実行するという意味ではありません。"
        },
        {
          "reason": "LWCのクライアント側コードにSOQLを置いて直接実行することはできません。"
        },
        {
          "reason": "Lightning から Apex メソッドを呼び、Apex の中で SOQL を実行する役割分担です。"
        },
        {
          "reason": "Streaming API は変更などの通知を受け取るためのもので、画面から任意の関連SOQLを同期実行する方法ではありません。"
        }
      ],
      "reading": [
        {
          "label": "LWC から呼ぶ Apex の権限管理",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html"
        }
      ]
    }
  },
  "69": {
    "explanation": "10,000件超を全件たどる前提では、必要な分だけ取得して一覧データを transient にする方法が妥当です。実装なら、一意に順序付けて前ページ最後のキーの次から LIMIT 件を取得する方法を検討します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html",
    "lesson": {
      "primer": "ビューステートは再送信時に画面を復元するための状態です。画面に50行しか出さなくても、Apexが全件を保持して送信すれば状態は膨らみます。",
      "why": "10,000件超を全件たどる前提では、必要な分だけ取得して一覧データを transient にする方法が妥当です。実装なら、一意に順序付けて前ページ最後のキーの次から LIMIT 件を取得する方法を検討します。",
      "options": [
        {
          "reason": "JavaScript Remoting は画面の状態を抑える選択肢ですが、セット全体を SOQL OFFSET だけで巡回できません。スキップできる行数は最大2,000です。"
        },
        {
          "reason": "ページ送り機能自体はありますが、結果集合は最大10,000件です。10,000件を超える全件を単一の StandardSetController で表示できません。"
        },
        {
          "reason": "OffsetController は Salesforce 標準のクラス名ではありません。独自実装には取得方法と上限の検討が必要です。"
        },
        {
          "reason": "必要なページ分だけ取得し、一覧データを transient にしてビューステートに載せない案です。transient の指定だけで取得件数が減るわけではありません。"
        }
      ],
      "reading": [
        {
          "label": "StandardSetController の10,000件制限",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html"
        },
        {
          "label": "ビューステートと transient",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-best-practices-perf-view-state.html"
        },
        {
          "label": "SOQL OFFSET の制限",
          "href": "https://developer.salesforce.com/blogs/2012/06/the-joys-of-soql-pagination"
        }
      ],
      "example": "12,000件を最初に取得して溜める代わりに、1ページ目に50件、次の操作でも次の50件だけを取得します。画面状態には可能な限り検索条件・最後のキーだけを持ちます。"
    }
  },
  "75": {
    "explanation": "<apex:page renderAs=\"pdf\"> を使います。CSSやフォントはPDF描画に対応する範囲で用い、JavaScriptで組み立てる見た目がそのまま印刷される前提にはしません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-output-pdf-renderas.html",
    "lesson": {
      "primer": "画面のHTMLをPDFに変換する設定と、すでにあるレスポンスの形式をブラウザーに伝える設定を分けます。",
      "why": "<apex:page renderAs=\"pdf\"> を使います。CSSやフォントはPDF描画に対応する範囲で用い、JavaScriptで組み立てる見た目がそのまま印刷される前提にはしません。",
      "options": [
        {
          "reason": "応答の形式を示す属性であり、Visualforce のHTMLをPDFに変換する指定ではありません。"
        },
        {
          "reason": "application/pdf は MIME タイプです。contentType だけでPDF変換処理が走るわけではありません。"
        },
        {
          "reason": "renderAs に pdf を指定すると Visualforce のPDFレンダラーがマークアップを変換します。"
        },
        {
          "reason": "renderAs はコンバーター名を使うので pdf が正しい値です。application/pdf はMIME型です。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce ページをPDFとして描画",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-output-pdf-renderas.html"
        }
      ]
    }
  },
  "81": {
    "explanation": "レコードページ、Experience Cloud（旧コミュニティ）のサイトページ、ホームページが対象です。LWC なら利用するビルダーとページのタイプに合わせたターゲットを指定します。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags",
    "lesson": {
      "primer": "Lightning App Builder や Experience Builder で部品をどこに置けるかの問題です。対応先はコンポーネントの設定で公開します。",
      "why": "レコードページ、Experience Cloud（旧コミュニティ）のサイトページ、ホームページが対象です。LWC なら利用するビルダーとページのタイプに合わせたターゲットを指定します。",
      "options": [
        {
          "reason": "標準レポートのページはこの一覧で想定されるカスタムLightningコンポーネント配置先ではありません。"
        },
        {
          "reason": "Lightning Connect（Salesforce Connect）は外部データアクセスの仕組みで、ページ種別ではありません。"
        },
        {
          "reason": "対応する target を設定すればレコード画面に配置できます。"
        },
        {
          "reason": "Experience Builder向けに公開した部品をサイトに配置できます。"
        },
        {
          "reason": "ホームページ向けの設定をした部品は Lightning App Builder に表示されます。"
        }
      ],
      "reading": [
        {
          "label": "Lightning コンポーネントの配置先ターゲット",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags"
        }
      ]
    }
  },
  "82": {
    "explanation": "対象オブジェクトの standardController を <apex:page> に指定します。商談なら standardController=\"Opportunity\" です。別のロジックが要るときにだけ extensions を追加します。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers",
    "lesson": {
      "primer": "標準の［表示］ボタンから既存の1レコードを表示する画面を置き換える話です。リスト画面で複数レコードを扱う場面とは別です。",
      "why": "対象オブジェクトの standardController を <apex:page> に指定します。商談なら standardController=\"Opportunity\" です。別のロジックが要るときにだけ extensions を追加します。",
      "options": [
        {
          "reason": "一覧のページ送り向けです。特定の商談1件を表示する標準アクションには不要です。"
        },
        {
          "reason": "独自の変数を初期化しても、対象オブジェクトの標準コントローラーの指定にはなりません。"
        },
        {
          "reason": "拡張クラスのコンストラクターは追加処理が必要なときの方法です。上書きに必要なページ宣言そのものではありません。"
        },
        {
          "reason": "商談IDを受け取る商談の標準コントローラーが、1件のデータを画面に提供します。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce 標準コントローラーを使用する",
          "href": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers"
        }
      ],
      "code": "<apex:page standardController=\"Opportunity\"> ... </apex:page>",
      "codeLabel": "構文例"
    }
  },
  "85": {
    "explanation": "$Setup.設定API名.項目API名 で現在の実行コンテキストの有効値を読み取ります。ユーザー別の値があれば優先され、なければプロファイル、その次に組織の既定値です。ユーザー別設定を無視して必ずプロファイルの生データを取る構文ではありません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-setup.html",
    "lesson": {
      "primer": "Visualforce のページは同じでも、実行ユーザーのプロファイルごとに別のURLを表示したい場面です。",
      "why": "$Setup.設定API名.項目API名 で現在の実行コンテキストの有効値を読み取ります。ユーザー別の値があれば優先され、なければプロファイル、その次に組織の既定値です。ユーザー別設定を無視して必ずプロファイルの生データを取る構文ではありません。",
      "options": [
        {
          "reason": "Visualforce の $Setup に Instance[Profile.Id] は不要で、有効な差し込み構文でもありません。"
        },
        {
          "reason": "ドット記法で設定名と項目名を参照します。適用対象の選択は Salesforce が行います。"
        },
        {
          "reason": "プロファイルIDを添字で渡す必要はありません。"
        },
        {
          "reason": "この添字記法も $Setup の差し込み式の仕様ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce グローバル変数 $Setup",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-setup.html"
        }
      ],
      "code": "{!$Setup.Url_Settings__c.URL__c}",
      "codeLabel": "構文例"
    }
  },
  "93": {
    "explanation": "Visualforceで印刷用の画面とCSSを用意し、ApexでPDFを生成したうえで商談へファイルとして関連付けます。または、PDF生成と商談への保存に対応する文書生成アプリを選びます。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-output-pdf-renderas.html",
    "lesson": {
      "primer": "仕事は「ブランドに合わせたPDFを生成する」と「該当する商談にファイルを保存する」の2段階です。紙の見た目を作るだけでは完了しません。",
      "why": "Visualforceで印刷用の画面とCSSを用意し、ApexでPDFを生成したうえで商談へファイルとして関連付けます。または、PDF生成と商談への保存に対応する文書生成アプリを選びます。",
      "options": [
        {
          "reason": "PDF描画機能を使って文書の見た目を作れます。商談への保存は別に実装する必要があります。"
        },
        {
          "reason": "フローだけで任意のPDFレイアウトを生成する仕組みではありません。PDF生成手段と組み合わせる余地はあります。"
        },
        {
          "reason": "要件に合うAppExchangeの文書生成アプリなら、文書を作って対象商談に保存する処理を任せられます。"
        },
        {
          "reason": "メールテンプレートはメール本文の生成用で、ブランドPDFを商談に保存する要件をそれだけで満たしません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce でPDFを生成",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-output-pdf-renderas.html"
        }
      ]
    }
  },
  "97": {
    "explanation": "標準の画面動作を使わず、取得・保存・遷移などをページ専用の Apex クラスに実装したいときの選択です。クエリ上限や権限制御を自動で改善する方法ではありません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-def.html",
    "lesson": {
      "primer": "標準の保存や画面遷移を土台として必要な部分だけ足すのが拡張で、画面の制御を自分で作るのがカスタムコントローラーです。",
      "why": "標準の画面動作を使わず、取得・保存・遷移などをページ専用の Apex クラスに実装したいときの選択です。クエリ上限や権限制御を自動で改善する方法ではありません。",
      "options": [
        {
          "reason": "コントローラーの選択だけでApexのSOQLガバナ制限は引き上がりません。"
        },
        {
          "reason": "ページの制御を標準コントローラーに依存せずに実装する用途です。"
        },
        {
          "reason": "標準の機能を使いつつ処理を足す要件にはコントローラー拡張が向きます。"
        },
        {
          "reason": "カスタム Apex では共有・オブジェクト・項目アクセスの扱いを設計する必要があります。クラス種別だけで強制されません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce のコントローラーの種類",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-def.html"
        }
      ]
    }
  },
  "100": {
    "explanation": "apex:stylesheet でCSSをリンクする、要素にインラインCSSを指定する、CSSファイルを静的リソースとして提供する、が実際に使える方法です。タグは単数形です。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-styling-custom.html",
    "lesson": {
      "primer": "Visualforce の画面を独自デザインにするため、CSSをどこに置き、どのタグで読み込むかを選ぶ問題です。",
      "why": "apex:stylesheet でCSSをリンクする、要素にインラインCSSを指定する、CSSファイルを静的リソースとして提供する、が実際に使える方法です。タグは単数形です。",
      "options": [
        {
          "reason": "apex:stylesheet は外部のCSSをページから読み込むためのタグです。"
        },
        {
          "reason": "style 属性で要素のスタイルを指定できます。共通のスタイルが増えるなら分離したCSSを検討します。"
        },
        {
          "reason": "apex:style ではなく、必要なら HTML の <style> または用意された正式なVisualforceタグを使います。"
        },
        {
          "reason": "正式名称は単数形の apex:stylesheet です。"
        },
        {
          "reason": "CSSや画像を静的リソースに登録してページから参照できます。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce に独自CSSを適用する",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-styling-custom.html"
        }
      ]
    }
  },
  "103": {
    "explanation": "既存画面に SLDS のスタイルシートを用意し、独自HTMLの要素に対応するクラスや構造を適用します。Visualforceの lightningStylesheets=true は主に既存のVisualforce標準部品の見た目を切り替える設定です。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-styling-slds.html",
    "lesson": {
      "primer": "元の画面はVisualforce内のサードパーティJavaScriptが描いています。目的は機能をLightningへ全面移植することではなく、既存画面をLightning風の見た目にすることです。",
      "why": "既存画面に SLDS のスタイルシートを用意し、独自HTMLの要素に対応するクラスや構造を適用します。Visualforceの lightningStylesheets=true は主に既存のVisualforce標準部品の見た目を切り替える設定です。",
      "options": [
        {
          "reason": "標準Visualforceの見た目を変える設定で、外部フレームワークが生成した独自要素は自動的にデザインしません。"
        },
        {
          "reason": "どこから画面を開けるかは設定できますが、既存HTMLの見た目をLightningに合わせる手段ではありません。"
        },
        {
          "reason": "SLDSのCSSを読み込むだけでなく、独自UI側の要素に `.slds-...` クラスを当てるのが意図です。"
        },
        {
          "reason": "要件が外観の変更なら、全面的な書き換えを必要条件にする理由はありません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce で Lightning Design System を使用する",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-styling-slds.html"
        }
      ]
    }
  },
  "108": {
    "explanation": "コントローラー拡張から返された取引先レコードのリストが、この例の表示対象となるデータ（MVCの Model 側）です。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers",
    "lesson": {
      "primer": "取引先一覧には検索・保存の処理、検索結果そのもの、描画の3つがあると考えます。問いは処理ではなく、アプリが扱うデータはどれかです。",
      "why": "コントローラー拡張から返された取引先レコードのリストが、この例の表示対象となるデータ（MVCの Model 側）です。",
      "options": [
        {
          "reason": "問い合わせるメソッドは、データの取り出しを担当する処理側です。"
        },
        {
          "reason": "保存するメソッドはデータを書き込む処理側です。"
        },
        {
          "reason": "取得された取引先レコードの集合は、画面に出すデータそのものです。"
        },
        {
          "reason": "JavaScriptで順番や表示を処理しても、その処理コードは取引先レコードそのものではありません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce の MVC とデータアクセス",
          "href": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers"
        }
      ]
    }
  },
  "132": {
    "explanation": "対象オブジェクトの standardController を <apex:page> に指定します。商談なら standardController=\"Opportunity\" です。別のロジックが要るときにだけ extensions を追加します。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers",
    "lesson": {
      "primer": "標準の［表示］ボタンから既存の1レコードを表示する画面を置き換える話です。リスト画面で複数レコードを扱う場面とは別です。",
      "why": "対象オブジェクトの standardController を <apex:page> に指定します。商談なら standardController=\"Opportunity\" です。別のロジックが要るときにだけ extensions を追加します。",
      "options": [
        {
          "reason": "PageReference はナビゲーション先を表す型で、上書き候補になるための指定ではありません。"
        },
        {
          "reason": "対象オブジェクトを標準コントローラーで扱うためのページ属性です。"
        },
        {
          "reason": "action 属性はページ読み込み時に呼ぶメソッドなどを指定するもので、対象オブジェクトを指定しません。"
        },
        {
          "reason": "標準コントローラーが対象レコードを扱うため、独自実装でのインスタンス化は必須ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce 標準コントローラーを使用する",
          "href": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers"
        }
      ],
      "code": "<apex:page standardController=\"Opportunity\"> ... </apex:page>",
      "codeLabel": "構文例"
    }
  },
  "133": {
    "explanation": "LWC は自己完結した UI 部品を組み合わせ、既存の基本コンポーネントも利用できます。これはViewの設計上の利点で、サーバーデバッグや自動コード生成を保証するものではありません。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html",
    "lesson": {
      "primer": "アプリの中身を丸ごと再利用するというより、入力部品や一覧など、画面の一部を別のページで使い回すことに注目します。",
      "why": "LWC は自己完結した UI 部品を組み合わせ、既存の基本コンポーネントも利用できます。これはViewの設計上の利点で、サーバーデバッグや自動コード生成を保証するものではありません。",
      "options": [
        {
          "reason": "正答の意図は「部品が自己完結し再利用できる」です。アプリ全体が必ず自己完結するという意味ではありません。"
        },
        {
          "reason": "標準の入力、レイアウト、データ表示などのコンポーネントを使って組み立てられます。"
        },
        {
          "reason": "サーバー側Apexのデバッグは可能ですが、ビューをLWCにしたこと固有の利点ではありません。"
        },
        {
          "reason": "LWCの採用だけでアプリロジックが自動生成されるわけではありません。"
        }
      ],
      "reading": [
        {
          "label": "Lightning コンポーネントの再利用",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html"
        }
      ]
    }
  },
  "135": {
    "explanation": "ページが引数なしで生成できる最上位のApexクラスを指定します。独自の引数付きコンストラクターも用意する場合は、ページ用の引数なしコンストラクターも確保します。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_custom_controllers",
    "lesson": {
      "primer": "Visualforceページに controller=\"MyController\" とだけ指定すると、ページがクラスを生成します。Visualforceから作れるコンストラクターがどの形かを問うています。",
      "why": "ページが引数なしで生成できる最上位のApexクラスを指定します。独自の引数付きコンストラクターも用意する場合は、ページ用の引数なしコンストラクターも確保します。",
      "options": [
        {
          "reason": "PageReferenceを返すのはページ遷移に使うアクションメソッドの例です。コンストラクターには戻り値の型を宣言しません。"
        },
        {
          "reason": "Apexのクラスをコントローラーとして指定する際に、PageReferenceの継承は必要ありません。"
        },
        {
          "reason": "Visualforceが引数なしで生成できるクラスです。"
        },
        {
          "reason": "専用のコントローラーインターフェース実装は必須ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce カスタムコントローラーの作り方",
          "href": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_custom_controllers"
        }
      ]
    }
  },
  "139": {
    "explanation": "対象オブジェクトの standardController を <apex:page> に指定します。商談なら standardController=\"Opportunity\" です。別のロジックが要るときにだけ extensions を追加します。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers",
    "lesson": {
      "primer": "標準の［表示］ボタンから既存の1レコードを表示する画面を置き換える話です。リスト画面で複数レコードを扱う場面とは別です。",
      "why": "対象オブジェクトの standardController を <apex:page> に指定します。商談なら standardController=\"Opportunity\" です。別のロジックが要るときにだけ extensions を追加します。",
      "options": [
        {
          "reason": "PageReference は Apex の型で、対象オブジェクトを指定するページ属性ではありません。"
        },
        {
          "reason": "override という指定で標準コントローラーは設定できません。"
        },
        {
          "reason": "controller はカスタム Apex コントローラーを指定する属性です。対象オブジェクトの標準コントローラーとは異なります。"
        },
        {
          "reason": "対象オブジェクトを標準アクションのコンテキストに結び付けます。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce 標準コントローラーを使用する",
          "href": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers"
        }
      ],
      "code": "<apex:page standardController=\"Opportunity\"> ... </apex:page>",
      "codeLabel": "構文例"
    }
  },
  "147": {
    "explanation": "@wire の第2引数は Apex 引数名をキーにしたオブジェクトです。'$searchTerm' は JavaScript 側のリアクティブ参照です。Apex 側は @AuraEnabled(cacheable=true) を付けた public または global の static メソッドにします。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/apex-wire-method.html",
    "lesson": {
      "primer": "検索欄の値 searchTerm が変わると、その値をキーにApexの検索結果が変わる構成です。LWC から呼ぶ方法と、Apex 側の公開方法を区別します。",
      "why": "@wire の第2引数は Apex 引数名をキーにしたオブジェクトです。'$searchTerm' は JavaScript 側のリアクティブ参照です。Apex 側は @AuraEnabled(cacheable=true) を付けた public または global の static メソッドにします。",
      "options": [
        {
          "reason": "第2引数のオブジェクトで、Apex引数 searchTerm と JavaScript 側のリアクティブ値を対応付けています。原文の曲がった引用符はコードでは通常の引用符にします。"
        },
        {
          "reason": "引数を単一の文字列で渡すのではなく、名前と値の対応をオブジェクトで指定します。"
        },
        {
          "reason": "@AuraEnabled は Apex を公開するアノテーションで、LWC JavaScript側の接続構文ではありません。"
        },
        {
          "reason": "同様に @AuraEnabled を JavaScript プロパティのデコレーターとして使うことはできません。"
        }
      ],
      "reading": [
        {
          "label": "LWC：Apex メソッドのワイヤー接続",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/apex-wire-method.html"
        }
      ],
      "example": "Apexの検索引数が null なら呼び出し対象、undefined ならワイヤーサービスは呼び出しません。画面側は accountList.data と accountList.error を区別します。",
      "code": "@wire(getAccounts, { searchTerm: '$searchTerm' }) accountList;",
      "codeLabel": "構文例"
    }
  },
  "151": {
    "explanation": "共通の親で情報を受け渡せない独立した DOM ツリーなら、Lightning Message Service（LMS）を使います。共通の親を実装できる場合は、Toggle → カスタムイベント → 親の unit → Temperature の公開プロパティという構成でも解けます。原文には階層の指定がありません。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/events-pubsub.html",
    "lesson": {
      "primer": "Toggle は単位を決める部品、Temperature はその単位で温度を表示する部品です。通信方法を選ぶ分かれ目は、見た目の近さではなく、部品同士が同じ親の下にいるかです。",
      "why": "共通の親で情報を受け渡せない独立した DOM ツリーなら、Lightning Message Service（LMS）を使います。共通の親を実装できる場合は、Toggle → カスタムイベント → 親の unit → Temperature の公開プロパティという構成でも解けます。原文には階層の指定がありません。",
      "options": [
        {
          "reason": "共通の親がイベントを受けて Temperature にプロパティを渡せる場合に有効です。独立した部品への通知にはそれだけでは足りません。"
        },
        {
          "reason": "公開メソッド呼び出しは親が子の参照を持つ場面なら可能です。独立した2部品を直接結びつける設計には向きません。"
        },
        {
          "reason": "アプリケーションイベントは主に Aura の仕組みです。LWC で独立した部品同士を結びつけるなら LMS を検討します。"
        },
        {
          "reason": "Toggle が単位を公開し、Temperature が同じメッセージチャネルを購読する構成です。独立した部品同士でも動きます。"
        }
      ],
      "reading": [
        {
          "label": "独立した DOM ツリー間の通信",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/events-pubsub.html"
        },
        {
          "label": "親子間のイベント伝播",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/events-propagation.html"
        }
      ],
      "example": "共通の親がいる：Toggle → 親（unit を C に更新）→ Temperature（C で表示）。親が別：Toggle が unit: C を公開 → Temperature が同じチャネルで受け取る。"
    }
  },
  "152": {
    "explanation": "extensions 属性の左側にある拡張が優先します。ExtensionA が ExtensionB より先なので、ページの {!save} は ExtensionA の save() に解決されます。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-extension.html",
    "lesson": {
      "primer": "Visualforce の同じ save アクションに、標準コントローラーと複数の拡張が同じ名前のメソッドを用意しています。どのメソッドを優先するルールかを問う問題です。",
      "why": "extensions 属性の左側にある拡張が優先します。ExtensionA が ExtensionB より先なので、ページの {!save} は ExtensionA の save() に解決されます。",
      "options": [
        {
          "reason": "ExtensionB が先頭なら候補になりますが、提示の順序では後です。"
        },
        {
          "reason": "対応する拡張メソッドがあるため、標準 save() より拡張が優先します。"
        },
        {
          "reason": "最初に指定した ExtensionA が同名メソッドを提供しているため、ここで解決されます。"
        },
        {
          "reason": "同名の拡張を順序で解決できるため、同名だけでエラーにはなりません。"
        }
      ],
      "reading": [
        {
          "label": "拡張が同じ名前のメソッドを持つ場合",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-extension.html"
        }
      ]
    }
  },
  "153": {
    "explanation": "StandardSetController のコンストラクターは sObject のリストか Database.QueryLocator を受け取ります。StandardController は単一の sObject 用です。原文中の曲がった引用符はそのままでは Apex の引用符として使えません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html",
    "lesson": {
      "primer": "画面の一覧には、SOQLで取った複数の取引先を入れる箱が必要です。コードの controller.getRecords() は、その箱から今のページの複数件を取り出す行です。",
      "why": "StandardSetController のコンストラクターは sObject のリストか Database.QueryLocator を受け取ります。StandardController は単一の sObject 用です。原文中の曲がった引用符はそのままでは Apex の引用符として使えません。",
      "options": [
        {
          "reason": "Database.query() はレコードのリストを返します。リストを受け取る StandardSetController のコンストラクターに合います。"
        },
        {
          "reason": "文字列SOQLから QueryLocator を作ります。もう一方の StandardSetController コンストラクターに合います。"
        },
        {
          "reason": "QueryLocator は複数レコードの集合を指すため、単一の sObject を受け取る StandardController に渡せません。"
        },
        {
          "reason": "角括弧の SOQL はここでは複数行のリストです。StandardController に複数行をそのまま渡す形には合いません。"
        },
        {
          "reason": "インラインSOQLを Database.getQueryLocator() に渡し、得られる QueryLocator で StandardSetController を作ります。"
        }
      ],
      "reading": [
        {
          "label": "StandardSetController の2種類のコンストラクター",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html"
        },
        {
          "label": "Database.getQueryLocator のオーバーロード",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html"
        }
      ],
      "example": "検索結果をすぐ List として持っている場合は List を渡せます。結果集合を指す QueryLocator を渡す形でも、表示時には getRecords() で現在ページの行を取り出します。"
    }
  },
  "154": {
    "explanation": "設定すべきものは .js-meta.xml の isExposed=true と lightning__RecordPage ターゲットです。原文のターゲット名には誤記があります。Account だけに限定する設定は別で、レコードページに置けるようにするだけなら必須ではありません。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags",
    "lesson": {
      "primer": "LWCのJavaScriptは部品の動き、.js-meta.xml は「管理者がどの種類のページにその部品を置けるか」を決める設定です。",
      "why": "設定すべきものは .js-meta.xml の isExposed=true と lightning__RecordPage ターゲットです。原文のターゲット名には誤記があります。Account だけに限定する設定は別で、レコードページに置けるようにするだけなら必須ではありません。",
      "options": [
        {
          "reason": "設定ファイルの target を使う点が合っています。正しい値は lightning__RecordPage で、選択肢のままでは動きません。"
        },
        {
          "reason": "ターゲットは JavaScript ではなく .js-meta.xml に設定します。"
        },
        {
          "reason": "masterLabel はビルダーに表示する部品名です。Account 専用に制限する指定とは別です。"
        },
        {
          "reason": "Lightning App Builder で利用可能にする公開設定です。置けるページ種別は target で別に指定します。"
        }
      ],
      "reading": [
        {
          "label": "コンポーネント設定タグ",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags"
        },
        {
          "label": "レコードページターゲットと対象オブジェクト",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-record-page.html"
        }
      ],
      "code": "<isExposed>true</isExposed>\n<targets><target>lightning__RecordPage</target></targets>",
      "codeLabel": "構文例"
    }
  },
  "156": {
    "explanation": "Aura のアプリケーションイベントはイベントオブジェクトの fire() を呼びます。LWCのブラウザー標準イベントは dispatchEvent() を使うため、混同しません。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/events-application-handling.html",
    "lesson": {
      "primer": "Auraのアプリケーションイベントは、発行側がイベントオブジェクトを用意して通知し、登録した受け手が受信する仕組みです。",
      "why": "Aura のアプリケーションイベントはイベントオブジェクトの fire() を呼びます。LWCのブラウザー標準イベントは dispatchEvent() を使うため、混同しません。",
      "options": [
        {
          "reason": "Aura のアプリケーションイベントの発行メソッドではありません。"
        },
        {
          "reason": "公式の呼び出しは fireEvent() ではなく fire() です。"
        },
        {
          "reason": "イベントオブジェクトに必要に応じて値を設定してから、fire() で発行します。"
        },
        {
          "reason": "登録と発行は別です。発行するコードではイベントオブジェクトの fire() を使います。"
        }
      ],
      "reading": [
        {
          "label": "Aura アプリケーションイベントを処理する",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/events-application-handling.html"
        }
      ]
    }
  },
  "162": {
    "explanation": "Aura コンポーネントに lightning:actionOverride を実装し、オブジェクトの Edit アクションの上書き先に選びます。LWC を使いたい場合は、標準アクションの差し替えを担う Aura の中に置きます。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides-markup.html",
    "lesson": {
      "primer": "［編集］を押したとき、別の追加ボタンが開くのではなく、既存の標準編集そのものを差し替える要件です。",
      "why": "Aura コンポーネントに lightning:actionOverride を実装し、オブジェクトの Edit アクションの上書き先に選びます。LWC を使いたい場合は、標準アクションの差し替えを担う Aura の中に置きます。",
      "options": [
        {
          "reason": "クイックアクションを追加しても、既存の標準［編集］のクリック先は変わりません。"
        },
        {
          "reason": "lightning:actionOverride を実装した Aura コンポーネントを上書き先として選びます。"
        },
        {
          "reason": "Lightning レコードページの編集と、標準 Edit ボタンそのものの差し替えは別です。"
        },
        {
          "reason": "画面フローは別アクションやラッパー内で使えますが、提示された「フローで直接上書き」は仕組みが異なります。"
        }
      ],
      "reading": [
        {
          "label": "標準アクションを Aura コンポーネントで上書き",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides-markup.html"
        }
      ]
    }
  },
  "163": {
    "explanation": "lightning-record-edit-form の中では lightning-input-field に Salary__c を指定します。項目が通貨型ならその型の入力として扱われ、Lightning Data Service がレコードアクセスと項目権限を適用します。",
    "link": "https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input-field.html",
    "lesson": {
      "primer": "要件は「通貨らしく表示する」だけでなく、Salesforceの Contact.Salary__c として入力・保存し、項目へのアクセス権も守ることです。",
      "why": "lightning-record-edit-form の中では lightning-input-field に Salary__c を指定します。項目が通貨型ならその型の入力として扱われ、Lightning Data Service がレコードアクセスと項目権限を適用します。",
      "options": [
        {
          "reason": "フォーム内で Salesforce の項目API名を指定します。項目の型とユーザーの権限をフォームが反映します。"
        },
        {
          "reason": "lightning-input-currency はこの用途の標準タグではありません。"
        },
        {
          "reason": "数値入力を通貨形式で表示できますが、value=\"Salary__c\" は項目への接続を意味しません。この記述では項目権限や保存は自動化されません。"
        },
        {
          "reason": "lightning-formatted-number は表示専用で、ユーザーから入力を受け取る項目ではありません。"
        }
      ],
      "reading": [
        {
          "label": "lightning-input-field の型・レコード編集フォーム",
          "href": "https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input-field.html"
        }
      ],
      "code": "<lightning-input-field field-name=\"Salary__c\"></lightning-input-field>",
      "codeLabel": "構文例"
    }
  },
  "168": {
    "explanation": "@AuraEnabled を付け、LWC から呼ぶメソッド自体は public または global の static にします。@wire を使う読み取りなら cacheable=true も必要です。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/apex-expose-method.html",
    "lesson": {
      "primer": "Apexメソッドをクライアントから呼べるように公開する宣言を選びます。Visualforceや外部RESTの公開機構とは別です。",
      "why": "@AuraEnabled を付け、LWC から呼ぶメソッド自体は public または global の static にします。@wire を使う読み取りなら cacheable=true も必要です。",
      "options": [
        {
          "reason": "@RestResource は Apex クラスを REST API として公開する目的で、コンポーネント用のアノテーションではありません。"
        },
        {
          "reason": "Aura や LWC から対応するApexを利用できるようにします。呼び出し権限を無条件で付与するものではありません。"
        },
        {
          "reason": "@RemoteAction は Visualforce の JavaScript Remoting の仕組みです。"
        },
        {
          "reason": "これはLightning向けのアノテーション名ではありません。フロー向けの InvocableMethod なども別用途です。"
        }
      ],
      "reading": [
        {
          "label": "Lightning Web コンポーネントへの Apex メソッド公開",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/apex-expose-method.html"
        }
      ]
    }
  },
  "184": {
    "explanation": "投稿とアンケートは標準 Chatter アクションです。これは提示候補内の答えで、公式の標準アクション全体には質問なども含まれます。",
    "link": "https://help.salesforce.com/s/articleView?id=sf.actions_chatter_actions.htm&language=en_US&type=5",
    "lesson": {
      "primer": "ユーザーのプロフィールに表示される標準 Chatter アクションの問題です。提示の中で、Lightning Experience と Salesforce Classic の違いを見分けます。",
      "why": "投稿とアンケートは標準 Chatter アクションです。これは提示候補内の答えで、公式の標準アクション全体には質問なども含まれます。",
      "options": [
        {
          "reason": "近況や文章を公開する標準 Chatter アクションです。"
        },
        {
          "reason": "Thanks (WDC) は公式では Classicの標準アクションにも含まれる、と区別されています。"
        },
        {
          "reason": "投票の選択肢を提示する標準 Chatter アクションです。"
        },
        {
          "reason": "Classicには単独の File アクションがあります。Lightningで投稿にファイルを添付できることとは別です。"
        },
        {
          "reason": "メール送信は、この標準 Chatter アクションの一覧には含まれません。"
        }
      ],
      "reading": [
        {
          "label": "ユーザープロファイルの標準 Chatter アクション",
          "href": "https://help.salesforce.com/s/articleView?id=sf.actions_chatter_actions.htm&language=en_US&type=5"
        }
      ]
    }
  },
  "185": {
    "explanation": "クライアント側コントローラーなどの JavaScript と、.auradoc のドキュメントが含まれ得ます。Apex クラスを使う場合も、そのクラス自身は別のメタデータです。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-bundle.html",
    "lesson": {
      "primer": "Auraのバンドルはコンポーネントを動かす画面側のファイルと、使い方を説明する付属ファイルを一体として管理します。",
      "why": "クライアント側コントローラーなどの JavaScript と、.auradoc のドキュメントが含まれ得ます。Apex クラスを使う場合も、そのクラス自身は別のメタデータです。",
      "options": [
        {
          "reason": "Auraから参照するサーバー側Apexクラスは、Auraバンドル内のリソースではありません。"
        },
        {
          "reason": "Flash は Aura バンドルのファイル種別ではありません。"
        },
        {
          "reason": "コントローラー、ヘルパー、レンダラーを JavaScript で記述できます。"
        },
        {
          "reason": "Aura には .auradoc のドキュメントリソースがあります。"
        }
      ],
      "reading": [
        {
          "label": "Aura コンポーネントバンドルのファイル種別",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-bundle.html"
        }
      ]
    }
  },
  "186": {
    "explanation": "フィード追跡などの条件を満たすと、作成者のプロファイルフィード、作成元レコードのフィード、新しいレコード自身の最初のフィード項目で確認できます。作成元をフォローする場合、最初の1人にだけ表示されるわけではありません。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.actions_overview_object_specific.htm&language=en_US&type=5",
    "lesson": {
      "primer": "「関連先の画面で作成アクションを押した」場合、どのフィードの一覧に新規作成が表示されるかです。",
      "why": "フィード追跡などの条件を満たすと、作成者のプロファイルフィード、作成元レコードのフィード、新しいレコード自身の最初のフィード項目で確認できます。作成元をフォローする場合、最初の1人にだけ表示されるわけではありません。",
      "options": [
        {
          "reason": "作成を行ったユーザーの Chatter プロファイルフィードが表示先になります。"
        },
        {
          "reason": "取引先ページから関連レコードを作成した場合、その取引先のフィードが作成元のフィードです。"
        },
        {
          "reason": "レコードを見る権限だけで、全ユーザーのプロファイルフィードに投稿されるわけではありません。"
        },
        {
          "reason": "新しいレコード自身のフィードにも最初の項目として載ります。"
        },
        {
          "reason": "フォロワーについて「最初の1人」という制限はありません。"
        }
      ],
      "reading": [
        {
          "label": "オブジェクト固有アクションとフィードの表示先",
          "href": "https://help.salesforce.com/s/articleView?id=platform.actions_overview_object_specific.htm&language=en_US&type=5"
        }
      ]
    }
  },
  "193": {
    "explanation": "標準コントローラーの save() と cancel() は組み込みアクションメソッドで、戻り先などを表す PageReference を返します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardcontroller.html",
    "lesson": {
      "primer": "Visualforce で1件開いて変更した後、保存して離れる、または取り消して離れる操作に対応するメソッドを選びます。",
      "why": "標準コントローラーの save() と cancel() は組み込みアクションメソッドで、戻り先などを表す PageReference を返します。",
      "options": [
        {
          "reason": "Merge は標準コントローラーの公開アクションメソッドではありません。"
        },
        {
          "reason": "現在のレコードを更新、または新規作成する標準の保存メソッドです。"
        },
        {
          "reason": "Apex DML に削除取り消しの操作はありますが、StandardController.undelete() という組み込みメソッドはこの一覧にありません。"
        },
        {
          "reason": "画面の編集を保存せずに離れる標準アクションです。"
        }
      ],
      "reading": [
        {
          "label": "StandardController のメソッド一覧",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardcontroller.html"
        }
      ]
    }
  },
  "194": {
    "explanation": "対応する構成で Salesforce モバイルアプリ、Experience Cloud、Lightning Experience で利用できます。Force.com はプラットフォーム名として使われた呼称で、この選択肢では個別のUI実行先を指していません。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html",
    "lesson": {
      "primer": "Lightning コンポーネントの実行先の製品名を選びます。同じ部品でも公開設定やフォームファクター制限を確認します。",
      "why": "対応する構成で Salesforce モバイルアプリ、Experience Cloud、Lightning Experience で利用できます。Force.com はプラットフォーム名として使われた呼称で、この選択肢では個別のUI実行先を指していません。",
      "options": [
        {
          "reason": "モバイルに対応したコンポーネント・画面構成で利用できます。"
        },
        {
          "reason": "プラットフォーム上に Lightning があることと、ここで問う明確な利用先の製品を選ぶことは別です。"
        },
        {
          "reason": "対応する Experience Builder サイト（旧コミュニティ）で使えます。"
        },
        {
          "reason": "Lightning Experience のページでは、配置先に公開されたコンポーネントを利用できます。"
        }
      ],
      "reading": [
        {
          "label": "Lightning フレームワークの概要",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html"
        }
      ]
    }
  },
  "203": {
    "explanation": "StandardSetController は行を束ね、次・前のページへの移動や共通項目値を一括で適用する機能を持ちます。扱える集合は最大10,000件です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html",
    "lesson": {
      "primer": "画面に単一レコードを出す標準コントローラーと、複数レコードをページ単位で扱うコントローラーを区別します。",
      "why": "StandardSetController は行を束ね、次・前のページへの移動や共通項目値を一括で適用する機能を持ちます。扱える集合は最大10,000件です。",
      "options": [
        {
          "reason": "既存コントローラーにロジックを足す目的ならコントローラー拡張を使います。"
        },
        {
          "reason": "getRecord() のプロトタイプに共通値を設定すれば、save 時にコレクションへ適用できます。"
        },
        {
          "reason": "ページサイズを指定し、next() や previous() を呼び、getRecords() で当該ページの行を扱えます。"
        },
        {
          "reason": "カスタム Apex でのクエリのアクセス制御を、一覧コントローラーを使うだけで代替することはできません。"
        }
      ],
      "reading": [
        {
          "label": "StandardSetController の一括更新とページ送り",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html"
        }
      ]
    }
  },
  "208": {
    "explanation": "作成用クイックアクションに事前定義値を設定すれば、ユーザーがアクションを押した時点で、必要な値をセットしたフォームを開けます。",
    "link": "https://help.salesforce.com/s/articleView?id=predefined_field_values.htm&language=en_US&type=0",
    "lesson": {
      "primer": "Classicのボタンで行っていたことは、ユーザーが押した時点で、初期値入りの作成フォームを開くことです。レコード保存前の画面が必要です。",
      "why": "作成用クイックアクションに事前定義値を設定すれば、ユーザーがアクションを押した時点で、必要な値をセットしたフォームを開けます。",
      "options": [
        {
          "reason": "入力規則は値が正しいか判断しますが、初期値付きフォームを開く操作にはなりません。"
        },
        {
          "reason": "トリガーはデータの保存処理で動き、作成前のフォームをユーザーに出しません。"
        },
        {
          "reason": "レコードトリガーフローはレコード変更で起動するため、ボタンから作成フォームを開く要件とは違います。"
        },
        {
          "reason": "レコード作成アクションの事前定義値を使えます。項目をアクションレイアウトに残すと初期値として表示され、利用者が変更できる場合があります。"
        }
      ],
      "reading": [
        {
          "label": "クイックアクションに項目の事前定義値を設定",
          "href": "https://help.salesforce.com/s/articleView?id=predefined_field_values.htm&language=en_US&type=0"
        }
      ]
    }
  },
  "215": {
    "explanation": "どちらもレコード固有のクイックアクションを利用するため、ユーザーがクリックした時にサーバー側ApexのHTTPコールアウトを起動できます。実装では、外部認証情報を画面に置かず、Named Credential等のサーバー側設定を使います。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&language=en_US&type=5",
    "lesson": {
      "primer": "起点は「商談を保存したとき」ではなく、担当者が詳細画面のボタンを押したときです。商談のIDを画面のアクションに渡し、その1件の情報をサーバー側から連携します。",
      "why": "どちらもレコード固有のクイックアクションを利用するため、ユーザーがクリックした時にサーバー側ApexのHTTPコールアウトを起動できます。実装では、外部認証情報を画面に置かず、Named Credential等のサーバー側設定を使います。",
      "options": [
        {
          "reason": "商談のコンテキストで Visualforce のクイックアクションを表示して、Apex側の処理を呼べます。"
        },
        {
          "reason": "説明上の起点が商談の更新です。利用者がボタンを押した場合だけという要件と違います。"
        },
        {
          "reason": "Lightningのクイックアクションを商談に配置し、ボタン操作時にApexの処理を呼べます。"
        },
        {
          "reason": "トリガーと非同期 callout 自体は別の設計で使えますが、起点が商談更新となり、クリック限定になりません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce・Lightningのオブジェクト固有クイックアクション",
          "href": "https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&language=en_US&type=5"
        }
      ]
    }
  },
  "219": {
    "explanation": "再利用できる独自Lightning UIなら、LWCで入力イベントと検証を実装できます。たとえば lightning-input の setCustomValidity() と reportValidity() で表示し、有効なときだけ保存します。画面のチェックに加え、重要な業務制約はサーバーでも守ります。",
    "link": "https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html",
    "lesson": {
      "primer": "取引先の入力画面で、保存ボタンを押したときに値が無効なら、データベースへ送らず欄のそばにエラーを見せたいという例です。",
      "why": "再利用できる独自Lightning UIなら、LWCで入力イベントと検証を実装できます。たとえば lightning-input の setCustomValidity() と reportValidity() で表示し、有効なときだけ保存します。画面のチェックに加え、重要な業務制約はサーバーでも守ります。",
      "options": [
        {
          "reason": "Visualforceでも入力検証は可能ですが、ここで想定する新規の再利用可能なLightning画面部品の答えとは異なります。"
        },
        {
          "reason": "カスタム部品から入力の値を読み、検証エラーを見せて、保存を呼ぶかを判断できます。"
        },
        {
          "reason": "画面フローも入力と検証ができます。要件がフローだけで完結するなら実務上は候補ですが、ここでは独自コンポーネントの実装技術を問うています。"
        },
        {
          "reason": "Vue はサードパーティのライブラリで、Salesforceが提供するLightning標準のコンポーネントモデルではありません。"
        }
      ],
      "reading": [
        {
          "label": "lightning-input のカスタム入力検証",
          "href": "https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html"
        }
      ]
    }
  },
  "220": {
    "explanation": "原文で意図を特定できるのは $Lightning.createComponent() と $Lightning.use() に対応する2つです。設問は3つを求めていますが、残りに正しい描画先のマークアップも <apex:includeLightning/> もありません。実装ではライブラリを読み込み、IDを持つ要素を作り、use のコールバック内で createComponent を呼びます。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/use-visualforce.html",
    "lesson": {
      "primer": "Visualforce は表示先を用意し、Lightning Out (beta) が依存アプリを読み込み、その中の部品を表示先に挿入します。",
      "why": "原文で意図を特定できるのは $Lightning.createComponent() と $Lightning.use() に対応する2つです。設問は3つを求めていますが、残りに正しい描画先のマークアップも <apex:includeLightning/> もありません。実装ではライブラリを読み込み、IDを持つ要素を作り、use のコールバック内で createComponent を呼びます。",
      "options": [
        {
          "reason": "意図は $Lightning.createComponent() です。実際の API には先頭の $ が必要です。"
        },
        {
          "reason": "HTMLの描画先は必要ですが、この表記には描画先IDがありません。例は <div id=\"lightning\"></div> です。"
        },
        {
          "reason": "意図は $Lightning.use() です。依存アプリの読み込みが済んでから部品を生成します。"
        },
        {
          "reason": "$Lightning.useComponent() はこの実装手順で使う公式メソッドではありません。"
        },
        {
          "reason": "この文字列は id 属性を持つ正しい描画先要素ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce での Lightning Out (beta) の手順",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/use-visualforce.html"
        }
      ],
      "caution": "設問の指定数と、確認できる候補数が一致しません。"
    }
  },
  "222": {
    "explanation": "Classic には Contact の標準コントローラーを使う Visualforce ページ、Lightning Experience には lightning:actionOverride を実装した Aura コンポーネントを指定できます。なお、Lightning Experienceで利用できるよう設定したVisualforceで上書きできる場合もあります。ここでは提示された組み合わせから選びます。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides-markup.html",
    "lesson": {
      "primer": "ユーザーは取引先責任者の標準［編集］を押します。Classic と Lightning Experience では、標準アクションの上書き先として選べる UI が同じとは限りません。",
      "why": "Classic には Contact の標準コントローラーを使う Visualforce ページ、Lightning Experience には lightning:actionOverride を実装した Aura コンポーネントを指定できます。なお、Lightning Experienceで利用できるよう設定したVisualforceで上書きできる場合もあります。ここでは提示された組み合わせから選びます。",
      "options": [
        {
          "reason": "Classic側は適切ですが、Lightning のレコードページを Edit の上書き先とする部分が要件に合いません。"
        },
        {
          "reason": "Classic側の Lightning ページが不適切です。"
        },
        {
          "reason": "Classicで Aura コンポーネントを上書き先にする点が不適切です。"
        },
        {
          "reason": "Classic の Visualforce と、Lightning Experience の Aura 上書きという組み合わせです。"
        }
      ],
      "reading": [
        {
          "label": "Aura を使う標準アクションの上書き",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides-markup.html"
        }
      ]
    }
  },
  "225": {
    "explanation": "lightning-record-edit-form の中では lightning-input-field に Salary__c を指定します。項目が通貨型ならその型の入力として扱われ、Lightning Data Service がレコードアクセスと項目権限を適用します。",
    "link": "https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input-field.html",
    "lesson": {
      "primer": "要件は「通貨らしく表示する」だけでなく、Salesforceの Contact.Salary__c として入力・保存し、項目へのアクセス権も守ることです。",
      "why": "lightning-record-edit-form の中では lightning-input-field に Salary__c を指定します。項目が通貨型ならその型の入力として扱われ、Lightning Data Service がレコードアクセスと項目権限を適用します。",
      "options": [
        {
          "reason": "数値入力を通貨形式で表示できますが、value=\"Salary__c\" は項目への接続を意味しません。この記述では項目権限や保存は自動化されません。"
        },
        {
          "reason": "lightning-input-currency はこの用途の標準タグではありません。"
        },
        {
          "reason": "フォーム内で Salesforce の項目API名を指定します。項目の型とユーザーの権限をフォームが反映します。"
        },
        {
          "reason": "lightning-formatted-number は表示専用で、ユーザーから入力を受け取る項目ではありません。"
        }
      ],
      "reading": [
        {
          "label": "lightning-input-field の型・レコード編集フォーム",
          "href": "https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input-field.html"
        }
      ],
      "code": "<lightning-input-field field-name=\"Salary__c\"></lightning-input-field>",
      "codeLabel": "構文例"
    }
  },
  "227": {
    "explanation": "イベント処理から Apex 呼び出しを行う JavaScript と、検証ロジックを実行する Apex クラスが制御側です。XMLは公開先などを定義するメタデータです。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/apex-expose-method.html",
    "lesson": {
      "primer": "検証ボタンを押したら、JavaScript が操作を受け、Apex がサーバー側で複雑な判定を返します。HTML はボタンと結果の見せ方を担当します。",
      "why": "イベント処理から Apex 呼び出しを行う JavaScript と、検証ロジックを実行する Apex クラスが制御側です。XMLは公開先などを定義するメタデータです。",
      "options": [
        {
          "reason": "クリックハンドラーが押下を受けて、必要な入力を集め、Apexを呼び出します。"
        },
        {
          "reason": "設定ファイルは Lightning App Builder にどこで配置できるかなどを宣言するもので、検証処理を行いません。"
        },
        {
          "reason": "サーバー側で業務条件を検証するため、この例では制御に参加しています。"
        },
        {
          "reason": "テンプレートはボタンや結果を表示します。クリックからの実際の検証処理は別です。"
        }
      ],
      "reading": [
        {
          "label": "LWC に Apex メソッドを公開する",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/apex-expose-method.html"
        }
      ]
    }
  },
  "230": {
    "explanation": "<apex:page> で standardController と recordSetVar を組み合わせると、標準リストコントローラーでレコード集合を扱えます。独自ロジックが必要なら、その上に拡張を追加します。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-sosc-about.html",
    "lesson": {
      "primer": "リストビュー上で複数レコードを選び、その選択を受け取る Visualforce ページを開く問題です。",
      "why": "<apex:page> で standardController と recordSetVar を組み合わせると、標準リストコントローラーでレコード集合を扱えます。独自ロジックが必要なら、その上に拡張を追加します。",
      "options": [
        {
          "reason": "拡張をつけるだけでは一覧用になりません。ページ側をリストコンテキストにする recordSetVar の指定を確認します。"
        },
        {
          "reason": "recordSetVar を対象にする標準リストコントローラーを使うには、standardController とともに宣言します。"
        },
        {
          "reason": "ボタン用マークアップや拡張だけでは、複数レコードの標準リストコンテキストを設定したことになりません。"
        },
        {
          "reason": "この2属性が標準の一覧コントローラーを選ぶポイントです。実際のリストボタンの設定では複数行選択も確認します。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce 標準リストコントローラー",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-sosc-about.html"
        }
      ]
    }
  },
  "233": {
    "explanation": "公式の段階は Capture、Bubble、Default の3つです。提示候補の中で公式名に当てはまるのは Default と Bubble です。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/events-application-handling-phases.html",
    "lesson": {
      "primer": "Aura のアプリケーションイベントは受け手を探して渡す過程が段階に分かれています。LWC のDOMイベントの設定を答える問題ではありません。",
      "why": "公式の段階は Capture、Bubble、Default の3つです。提示候補の中で公式名に当てはまるのは Default と Bubble です。",
      "options": [
        {
          "reason": "提示された語は公式の段階名ではありません。残る正しい段階名は Capture です。"
        },
        {
          "reason": "Default は、アプリケーションイベントでサポートされるフェーズです。"
        },
        {
          "reason": "Bubble は、イベントを発生元から上方向へたどって扱うフェーズです。"
        },
        {
          "reason": "この語はフェーズ名ではありません。イベントを生成・発行するAPIとは区別します。"
        }
      ],
      "reading": [
        {
          "label": "Aura アプリケーションイベントのフェーズ",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/events-application-handling-phases.html"
        }
      ]
    }
  },
  "236": {
    "explanation": "10,000件超を全件たどる前提では、必要な分だけ取得して一覧データを transient にする方法が妥当です。実装なら、一意に順序付けて前ページ最後のキーの次から LIMIT 件を取得する方法を検討します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html",
    "lesson": {
      "primer": "ビューステートは再送信時に画面を復元するための状態です。画面に50行しか出さなくても、Apexが全件を保持して送信すれば状態は膨らみます。",
      "why": "10,000件超を全件たどる前提では、必要な分だけ取得して一覧データを transient にする方法が妥当です。実装なら、一意に順序付けて前ページ最後のキーの次から LIMIT 件を取得する方法を検討します。",
      "options": [
        {
          "reason": "OffsetController は Salesforce 標準のクラス名ではありません。独自実装には取得方法と上限の検討が必要です。"
        },
        {
          "reason": "ページ送り機能自体はありますが、結果集合は最大10,000件です。10,000件を超える全件を単一の StandardSetController で表示できません。"
        },
        {
          "reason": "JavaScript Remoting は画面の状態を抑える選択肢ですが、セット全体を SOQL OFFSET だけで巡回できません。スキップできる行数は最大2,000です。"
        },
        {
          "reason": "必要なページ分だけ取得し、一覧データを transient にしてビューステートに載せない案です。transient の指定だけで取得件数が減るわけではありません。"
        }
      ],
      "reading": [
        {
          "label": "StandardSetController の10,000件制限",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html"
        },
        {
          "label": "ビューステートと transient",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-best-practices-perf-view-state.html"
        },
        {
          "label": "SOQL OFFSET の制限",
          "href": "https://developer.salesforce.com/blogs/2012/06/the-joys-of-soql-pagination"
        }
      ],
      "example": "12,000件を最初に取得して溜める代わりに、1ページ目に50件、次の操作でも次の50件だけを取得します。画面状態には可能な限り検索条件・最後のキーだけを持ちます。"
    }
  },
  "249": {
    "explanation": "Aura のマークアップでは <lightning:flow aura:id=\"onboarding\"/> を使い、クライアント側から component.find('onboarding').startFlow('accountOnboarding') でフローのAPI参照名を渡します。原文では選択肢の違いが失われており、番号・文字は確定できません。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-flow-cmp.html",
    "lesson": {
      "primer": "Aura のコンポーネントの中に、Flow Builder で作った画面フローの実行領域を置く問題です。逆に Aura をフローの部品として置く話ではありません。",
      "why": "Aura のマークアップでは <lightning:flow aura:id=\"onboarding\"/> を使い、クライアント側から component.find('onboarding').startFlow('accountOnboarding') でフローのAPI参照名を渡します。原文では選択肢の違いが失われており、番号・文字は確定できません。",
      "options": [
        {
          "reason": "原文の選択肢はタグ構文を示していません。Aura で用いる有効なタグは lightning:flow です。"
        },
        {
          "reason": "原文の選択肢はタグ構文を示していません。Aura で用いる有効なタグは lightning:flow です。"
        },
        {
          "reason": "原文の選択肢はタグ構文を示していません。Aura で用いる有効なタグは lightning:flow です。"
        },
        {
          "reason": "原文の選択肢はタグ構文を示していません。Aura で用いる有効なタグは lightning:flow です。"
        }
      ],
      "reading": [
        {
          "label": "Aura にフローを埋め込む",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-flow-cmp.html"
        }
      ],
      "caution": "正式な識別子で学習し、原文の選択肢番号は暗記しないでください。LWC版のタグは lightning-flow です。"
    }
  },
  "253": {
    "explanation": "部品を作り、適切な配置先に公開して Lightning ページを構成できます。コードで実装するのは再利用可能な部品、管理者が Lightning App Builder で組み合わせるのはページです。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html",
    "lesson": {
      "primer": "フレームワークで主に作るのは、組み合わせて画面を構成するUI部品です。他システム連携やClassic用JavaScriptボタンを作るための機能ではありません。",
      "why": "部品を作り、適切な配置先に公開して Lightning ページを構成できます。コードで実装するのは再利用可能な部品、管理者が Lightning App Builder で組み合わせるのはページです。",
      "options": [
        {
          "reason": "Classicの独立したカスタム画面は、一般にはVisualforceなど別の枠組みで考えます。"
        },
        {
          "reason": "UIコンポーネントは連携処理を起動できますが、フレームワークの主用途はユーザーインターフェースです。"
        },
        {
          "reason": "公開した部品を組み合わせ、ホームやレコードなどの Lightning ページを作れます。"
        },
        {
          "reason": "旧来の JavaScript ボタンを作成するためのフレームワークではありません。"
        }
      ],
      "reading": [
        {
          "label": "Lightning コンポーネントの再利用と画面構成",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html"
        }
      ]
    }
  },
  "256": {
    "explanation": "<apex:page renderAs=\"pdf\"> を使います。CSSやフォントはPDF描画に対応する範囲で用い、JavaScriptで組み立てる見た目がそのまま印刷される前提にはしません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-output-pdf-renderas.html",
    "lesson": {
      "primer": "画面のHTMLをPDFに変換する設定と、すでにあるレスポンスの形式をブラウザーに伝える設定を分けます。",
      "why": "<apex:page renderAs=\"pdf\"> を使います。CSSやフォントはPDF描画に対応する範囲で用い、JavaScriptで組み立てる見た目がそのまま印刷される前提にはしません。",
      "options": [
        {
          "reason": "application/pdf は MIME タイプです。contentType だけでPDF変換処理が走るわけではありません。"
        },
        {
          "reason": "renderAs に pdf を指定すると Visualforce のPDFレンダラーがマークアップを変換します。"
        },
        {
          "reason": "renderAs はコンバーター名を使うので pdf が正しい値です。application/pdf はMIME型です。"
        },
        {
          "reason": "応答の形式を示す属性であり、Visualforce のHTMLをPDFに変換する指定ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce ページをPDFとして描画",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-output-pdf-renderas.html"
        }
      ]
    }
  },
  "258": {
    "explanation": "setStorable() は古い Aura のクライアント側キャッシュ方法です。公式ガイドでは API 44.0 以降の Aura は読み取り専用の Apex メソッドに @AuraEnabled(cacheable=true) を付けます。LWC も同じアノテーションを使い、@wire では必須です。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-storable-actions.html",
    "lesson": {
      "primer": "同じApex読み取り結果をブラウザー側で再利用して、同一条件でのサーバー往復を減らす問題です。Aura と LWC、および Aura の API バージョンを区別します。",
      "why": "setStorable() は古い Aura のクライアント側キャッシュ方法です。公式ガイドでは API 44.0 以降の Aura は読み取り専用の Apex メソッドに @AuraEnabled(cacheable=true) を付けます。LWC も同じアノテーションを使い、@wire では必須です。",
      "options": [
        {
          "reason": "Aura の旧方式で、サーバーアクションを JavaScript 側で個別にキャッシュ対象にします。"
        },
        {
          "reason": "cachedAlert はキャッシュの正しいアノテーション引数ではありません。"
        },
        {
          "reason": "Apex メソッドの引数名は storable ではなく cacheable です。"
        },
        {
          "reason": "Cookie を付けても Lightning の Apex ワイヤーサービスや Aura のアクションキャッシュは構成されません。"
        }
      ],
      "reading": [
        {
          "label": "Aura のクライアント側キャッシュと API 44.0",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-storable-actions.html"
        },
        {
          "label": "LWC：Apex メソッドのワイヤー接続",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/apex-wire-method.html"
        }
      ]
    }
  },
  "261": {
    "explanation": "escape=false は、信頼できない値の HTML エスケープを無効にする指定です。URLパラメーターを使う方はタグの表記にも乱れがあります。HTML本文を表示するなら通常は既定のエスケープを保ち、属性や JavaScript など別の場所ではその文脈に合う安全な出力を使います。",
    "link": "https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-cross-site-scripting.html",
    "lesson": {
      "primer": "画面に入力値やURLのパラメーターを出すとき、その値はHTML指示ではなく、文字として表示する必要があります。",
      "why": "escape=false は、信頼できない値の HTML エスケープを無効にする指定です。URLパラメーターを使う方はタグの表記にも乱れがあります。HTML本文を表示するなら通常は既定のエスケープを保ち、属性や JavaScript など別の場所ではその文脈に合う安全な出力を使います。",
      "options": [
        {
          "reason": "ユーザー入力をエスケープせず表示するため、構文の意図として安全ではありません。"
        },
        {
          "reason": "入力元は同様でも、HTML本文でエスケープを有効にする点が違います。"
        },
        {
          "reason": "URLパラメーターは信頼できませんが、HTML本文でエスケープを有効にしています。"
        },
        {
          "reason": "URLから受け取った値に対してエスケープを無効にする点が問題です。タグの綴り・空白を正した場合の挙動を問う選択肢です。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce のセキュリティとエスケープ",
          "href": "https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-cross-site-scripting.html"
        }
      ]
    }
  },
  "263": {
    "explanation": "最も適切なのはクライアント側レンダリングです。ブラウザー側で部品を描画・更新できるため、画面操作のたびにサーバー側でページ全体のHTMLを組み立て直す構成を避けられます。個々の画面が必ず高速になる保証ではありません。",
    "link": "https://developer.salesforce.com/blogs/2020/06/lightning-web-components-performance-best-practices",
    "lesson": {
      "primer": "この問題の焦点は、部品の表示がいつ・どこで作られるかです。たとえば検索ボタンを押すと、Lightning の部品が検索結果の表示を担当し、ページ全体を毎回描き直す必要はありません。",
      "why": "最も適切なのはクライアント側レンダリングです。ブラウザー側で部品を描画・更新できるため、画面操作のたびにサーバー側でページ全体のHTMLを組み立て直す構成を避けられます。個々の画面が必ず高速になる保証ではありません。",
      "options": [
        {
          "reason": "標準部品にはアクセシビリティ対応がありますが、カスタム画面全体の適合を自動的に保証してくれるわけではありません。"
        },
        {
          "reason": "外部ライブラリを利用する仕組みはありますが、互換性や読み込み方に制約があります。「容易」を無条件に成り立つ性能上の利点とは言えません。"
        },
        {
          "reason": "対応ブラウザーが定められており、すべてのブラウザーへの互換性を保証しません。"
        },
        {
          "reason": "クライアント側で表示を作り、状態の変化に応じて対象の部品を更新できる点が、問われている利点です。"
        }
      ],
      "reading": [
        {
          "label": "LWCのパフォーマンス ベストプラクティス",
          "href": "https://developer.salesforce.com/blogs/2020/06/lightning-web-components-performance-best-practices"
        }
      ]
    }
  },
  "274": {
    "explanation": "イベント処理の共通部分はヘルパーへ集約でき、下位部品のイベントを親で受けて意味のある上位イベントにすることもできます。部品内で足りる伝達はコンポーネントイベントを優先します。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/events-best-practices.html",
    "lesson": {
      "primer": "Auraで「子部品のクリック」をそのままアプリ全体に知らせるのではなく、必要な範囲だけに、その操作の業務上の意味を通知します。",
      "why": "イベント処理の共通部分はヘルパーへ集約でき、下位部品のイベントを親で受けて意味のある上位イベントにすることもできます。部品内で足りる伝達はコンポーネントイベントを優先します。",
      "options": [
        {
          "reason": "同じ処理を複数のハンドラーで共有しやすくなります。"
        },
        {
          "reason": "例：クリックそのものを広めるのでなく、親が選択確定という意味に変換して通知します。"
        },
        {
          "reason": "アプリケーションイベントを常に優先すると、監視範囲が広くなります。公式の推奨は可能ならコンポーネントイベントです。"
        },
        {
          "reason": "アプリ全体の処理が本当に必要な場合は、対象範囲に合うアプリケーションイベントを検討します。"
        }
      ],
      "reading": [
        {
          "label": "Aura のイベント設計ベストプラクティス",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/events-best-practices.html"
        }
      ]
    }
  },
  "276": {
    "explanation": "Visualforce の差し込み式 {!Contact.Account.Name} で、Contact → Account の参照関係 → Account.Name をたどれます。カスタム参照関係では通常、式で関係名（例：Parent__r）を使います。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers",
    "lesson": {
      "primer": "1件の取引先責任者の画面に、その人が所属する親の取引先名を表示します。子のレコードから、取引先への参照を1つたどるだけです。",
      "why": "Visualforce の差し込み式 {!Contact.Account.Name} で、Contact → Account の参照関係 → Account.Name をたどれます。カスタム参照関係では通常、式で関係名（例：Parent__r）を使います。",
      "options": [
        {
          "reason": "追加処理で検索することはできますが、標準コントローラーで現在の取引先責任者から直接たどれます。"
        },
        {
          "reason": "Contact が手元の子レコード、Account が関係、Name が親側の項目です。"
        },
        {
          "reason": "取引先用の2つ目の標準コントローラーを追加しなくても関係を参照できます。"
        },
        {
          "reason": "親項目を読み出す機能はあるものの、表示だけなら独自の SOQL は不要です。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce 標準コントローラーと差し込み項目",
          "href": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers"
        }
      ]
    }
  },
  "280": {
    "explanation": "カスタムクライアント描画を調整するレンダラーと、部品に付随するCSSのリソースは Aura バンドルの正式な構成要素です。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-bundle.html",
    "lesson": {
      "primer": "Auraの部品の見た目と描画処理は、部品のマークアップと一緒にバンドルに置けます。",
      "why": "カスタムクライアント描画を調整するレンダラーと、部品に付随するCSSのリソースは Aura バンドルの正式な構成要素です。",
      "options": [
        {
          "reason": "レンダラー JavaScript で、必要に応じてコンポーネントの既定の描画処理を拡張・変更できます。"
        },
        {
          "reason": "minify のスクリプトは Aura バンドルの専用リソースとして定義されません。"
        },
        {
          "reason": "コンポーネントに適用するスタイルをCSSとして同じバンドルに含められます。"
        },
        {
          "reason": "グローバル設定用のプロパティファイルは、ここでいう Aura バンドルのリソース種別ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Aura バンドルの Renderer と Style",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-bundle.html"
        }
      ]
    }
  },
  "284": {
    "explanation": "Visualforceの StandardSetController は、一覧のページサイズ・次ページ・前ページ・現在のページのデータへのアクセスを提供します。集合は最大10,000件なので、超える場合は別の取得設計が必要です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html",
    "lesson": {
      "primer": "一覧を画面に出すとき、毎回すべてを表示せず、次へ／前へで表示するレコード集合を変えたい場面です。",
      "why": "Visualforceの StandardSetController は、一覧のページサイズ・次ページ・前ページ・現在のページのデータへのアクセスを提供します。集合は最大10,000件なので、超える場合は別の取得設計が必要です。",
      "options": [
        {
          "reason": "StandardController は主に現在の1件を扱い、レコード集合のページ送り用のAPIはありません。"
        },
        {
          "reason": "action は呼び出す処理を指定しますが、ページ位置や取得範囲を管理しません。"
        },
        {
          "reason": "extensions は追加のApexクラスを指定する属性で、それ自体がページ送りを提供するわけではありません。"
        },
        {
          "reason": "ページサイズを設定し、next()/previous() で位置を変え、getRecords() でそのページを取得できます。"
        }
      ],
      "reading": [
        {
          "label": "StandardSetController のページ送り",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html"
        }
      ]
    }
  },
  "289": {
    "explanation": "どちらもレコード固有のクイックアクションを利用するため、ユーザーがクリックした時にサーバー側ApexのHTTPコールアウトを起動できます。実装では、外部認証情報を画面に置かず、Named Credential等のサーバー側設定を使います。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&language=en_US&type=5",
    "lesson": {
      "primer": "起点は「商談を保存したとき」ではなく、担当者が詳細画面のボタンを押したときです。商談のIDを画面のアクションに渡し、その1件の情報をサーバー側から連携します。",
      "why": "どちらもレコード固有のクイックアクションを利用するため、ユーザーがクリックした時にサーバー側ApexのHTTPコールアウトを起動できます。実装では、外部認証情報を画面に置かず、Named Credential等のサーバー側設定を使います。",
      "options": [
        {
          "reason": "商談のコンテキストで Visualforce のクイックアクションを表示して、Apex側の処理を呼べます。"
        },
        {
          "reason": "説明上の起点が商談の更新です。利用者がボタンを押した場合だけという要件と違います。"
        },
        {
          "reason": "Lightningのクイックアクションを商談に配置し、ボタン操作時にApexの処理を呼べます。"
        },
        {
          "reason": "トリガーと非同期 callout 自体は別の設計で使えますが、起点が商談更新となり、クリック限定になりません。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce・Lightningのオブジェクト固有クイックアクション",
          "href": "https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&language=en_US&type=5"
        }
      ]
    }
  },
  "293": {
    "explanation": "最も適切なのはクライアント側レンダリングです。ブラウザー側で部品を描画・更新できるため、画面操作のたびにサーバー側でページ全体のHTMLを組み立て直す構成を避けられます。個々の画面が必ず高速になる保証ではありません。原文末尾の「3つ」に合う確実な正答は確認できません。",
    "link": "https://developer.salesforce.com/blogs/2020/06/lightning-web-components-performance-best-practices",
    "lesson": {
      "primer": "この問題の焦点は、部品の表示がいつ・どこで作られるかです。たとえば検索ボタンを押すと、Lightning の部品が検索結果の表示を担当し、ページ全体を毎回描き直す必要はありません。",
      "why": "最も適切なのはクライアント側レンダリングです。ブラウザー側で部品を描画・更新できるため、画面操作のたびにサーバー側でページ全体のHTMLを組み立て直す構成を避けられます。個々の画面が必ず高速になる保証ではありません。原文末尾の「3つ」に合う確実な正答は確認できません。",
      "options": [
        {
          "reason": "標準部品にはアクセシビリティ対応がありますが、カスタム画面全体の適合を自動的に保証してくれるわけではありません。"
        },
        {
          "reason": "外部ライブラリを利用する仕組みはありますが、互換性や読み込み方に制約があります。「容易」を無条件に成り立つ性能上の利点とは言えません。"
        },
        {
          "reason": "対応ブラウザーが定められており、すべてのブラウザーへの互換性を保証しません。"
        },
        {
          "reason": "クライアント側で表示を作り、状態の変化に応じて対象の部品を更新できる点が、問われている利点です。"
        }
      ],
      "reading": [
        {
          "label": "LWCのパフォーマンス ベストプラクティス",
          "href": "https://developer.salesforce.com/blogs/2020/06/lightning-web-components-performance-best-practices"
        }
      ]
    }
  },
  "294": {
    "explanation": "getParameters() の戻り型は Map<String, String> です。キーがパラメーター名、値が文字列です。渡された値を型の正しさや対象レコード権限の証明として扱ってはいけません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-methods.html",
    "lesson": {
      "primer": "URLが /apex/P?id=001…&mode=edit のとき、id と mode それぞれの値をキーで引きたい場面です。",
      "why": "getParameters() の戻り型は Map<String, String> です。キーがパラメーター名、値が文字列です。渡された値を型の正しさや対象レコード権限の証明として扱ってはいけません。",
      "options": [
        {
          "reason": "List は順序付きの値で、名前から値を引くこの戻り型ではありません。"
        },
        {
          "reason": "キーと値を文字列として保持するマップです。"
        },
        {
          "reason": "文字列配列では、名前と値の対応を返すこのAPIの型になりません。"
        },
        {
          "reason": "Enum は定義済みの列挙値で、動的なURL入力の対応表ではありません。"
        }
      ],
      "reading": [
        {
          "label": "PageReference.getParameters() の戻り値",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-methods.html"
        }
      ],
      "code": "String mode = ApexPages.currentPage().getParameters().get('mode');",
      "codeLabel": "構文例"
    }
  },
  "299": {
    "explanation": "再利用可能な Lightning 部品を作り、対応する場所とフォームファクターで使えるため、端末ごとに画面を一から作り直さずにすみます。ただし画面幅、タッチ操作や利用可能なAPIの違いは確認します。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html",
    "lesson": {
      "primer": "一度作った入力部品を、対応するデスクトップ画面とモバイル画面で使い回せるか、という開発効率の問題です。",
      "why": "再利用可能な Lightning 部品を作り、対応する場所とフォームファクターで使えるため、端末ごとに画面を一から作り直さずにすみます。ただし画面幅、タッチ操作や利用可能なAPIの違いは確認します。",
      "options": [
        {
          "reason": "同じ部品を対象デバイスで再利用できる点がフレームワークの利点です。"
        },
        {
          "reason": "ソースの履歴やブランチ管理は Git などの別の機能です。"
        },
        {
          "reason": "コードレビューの基準を作ることはチームの開発プロセスであり、UIフレームワークの役割ではありません。"
        },
        {
          "reason": "アジャイルの進め方を強制する仕組みではありません。"
        }
      ],
      "reading": [
        {
          "label": "Lightning Aura Components の概要",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html"
        }
      ]
    }
  },
  "302": {
    "explanation": "apex:message はエラーを画面に表示する部品を指定しています。Apex側では DmlException を捕捉して ApexPages.addMessages(e) で画面に渡します。特定の欄なら for で入力コンポーネントを指定した apex:message、ページ上部のエラーなら apex:messages や apex:pageMessages を使います。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-validation.html",
    "lesson": {
      "primer": "画面で「保存」を押す → ApexがDMLを実行 → 入力規則違反を受け取る → Visualforceで理由を表示、という流れです。表示部品を置くだけでは、独自コントローラーから画面への例外の受け渡しはできません。",
      "why": "apex:message はエラーを画面に表示する部品を指定しています。Apex側では DmlException を捕捉して ApexPages.addMessages(e) で画面に渡します。特定の欄なら for で入力コンポーネントを指定した apex:message、ページ上部のエラーなら apex:messages や apex:pageMessages を使います。",
      "options": [
        {
          "reason": "try/catch は必要になり得ますが、独自の例外クラスは不要です。DMLで返る例外を捕捉し、メッセージを画面に渡します。"
        },
        {
          "reason": "コントローラー属性に文章を持つだけでは、入力規則違反が自動で表示されません。"
        },
        {
          "reason": "upsert は保存方法の一つです。入力規則で失敗する点も、画面へエラーを渡す必要がある点も同じです。"
        },
        {
          "reason": "項目エラーをその欄の近くに表示する部品です。対象の入力欄を for で指定し、独自コントローラーからエラーを渡します。"
        }
      ],
      "reading": [
        {
          "label": "入力規則とカスタムコントローラー",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-validation.html"
        }
      ],
      "code": "catch (DmlException e) { ApexPages.addMessages(e); return null; }",
      "codeLabel": "構文例"
    }
  },
  "304": {
    "explanation": "<apex:includeLightning/> はライブラリの準備、$Lightning.use() は依存アプリの準備、$Lightning.createComponent() は準備後の描画です。実際には別途、IDを持つHTML要素を差し込み先にします。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/use-visualforce.html",
    "lesson": {
      "primer": "Visualforce ページは表示先、Lightning Out (beta) の依存アプリは使う部品の宣言、作成の呼び出しはそれを表示先へ差し込む役割です。",
      "why": "<apex:includeLightning/> はライブラリの準備、$Lightning.use() は依存アプリの準備、$Lightning.createComponent() は準備後の描画です。実際には別途、IDを持つHTML要素を差し込み先にします。",
      "options": [
        {
          "reason": "この名称は Lightning Components for Visualforce の公式手順では使いません。"
        },
        {
          "reason": "依存アプリを読み込むAPIです。このコールバックで部品の作成を呼びます。"
        },
        {
          "reason": "必要な部品と属性・描画先IDを指定して差し込みます。"
        },
        {
          "reason": "SLDSのスタイルを読み込むための別機能です。Lightning Out のランタイムを読み込むタグではありません。"
        },
        {
          "reason": "Visualforceで Lightning Components for Visualforce のライブラリを読み込むタグです。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce からの Lightning Out (beta) 利用",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/use-visualforce.html"
        }
      ]
    }
  },
  "310": {
    "explanation": "Lightning Data Service は UI API が扱うデータに対し、共有、オブジェクト権限、項目権限をユーザーのコンテキストで適用します。別経路で独自の Apex を呼び出すときは、そのApex側のアクセス制御を別に考えます。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/data-ui-api.html",
    "lesson": {
      "primer": "LDSで1件を表示する話です。「オブジェクトを読めるか」「そのレコードを読めるか」「その項目を読めるか」は別々の許可です。",
      "why": "Lightning Data Service は UI API が扱うデータに対し、共有、オブジェクト権限、項目権限をユーザーのコンテキストで適用します。別経路で独自の Apex を呼び出すときは、そのApex側のアクセス制御を別に考えます。",
      "options": [
        {
          "reason": "LDSが Salesforce の権限を適用します。そのため同じ画面でも実行ユーザーにより表示可能な項目が異なります。"
        },
        {
          "reason": "LDSは項目レベルセキュリティを適用します。"
        },
        {
          "reason": "with sharing は Apex のレコードレベル共有の構文です。LDSの利用にApexクラスの追加は不要です。"
        },
        {
          "reason": "isAccessible() は Apex Describe 等で権限を手で確認する方法の一つです。LDSを使ったデータ取得の必須手順ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Lightning Data Service と UI API",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/data-ui-api.html"
        }
      ],
      "example": "給与項目を読めないユーザーがいる場合、そのLDSベースの画面が権限を無視して同じ給与を返すと考えてはいけません。"
    }
  },
  "311": {
    "explanation": "Lightning Component Framework には Aura と LWC の2つのコンポーネントモデルがあります。どちらもクライアント側の状態・イベント処理を構成できますが、対応機能が足りる新規開発なら LWC を先に検討します。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html",
    "lesson": {
      "primer": "スマートフォンとPCで使い、タッチ操作を処理し、その画面の入力状態をクライアント側で保持するアプリを作るという条件です。",
      "why": "Lightning Component Framework には Aura と LWC の2つのコンポーネントモデルがあります。どちらもクライアント側の状態・イベント処理を構成できますが、対応機能が足りる新規開発なら LWC を先に検討します。",
      "options": [
        {
          "reason": "AuraはLightningフレームワークのコンポーネントモデルです。クライアント側のイベント処理を記述できます。"
        },
        {
          "reason": "JavaScriptを併用できても、Visualforceコンポーネントは設問のLightningフレームワークのモデルではありません。"
        },
        {
          "reason": "LWCはWeb標準に沿うもう一つのコンポーネントモデルです。"
        },
        {
          "reason": "Visualforceページは異なるフレームワークです。ブラウザーで動くことだけで選ぶ設問ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Aura と LWC のプログラミングモデル",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/intro-lightning.html"
        }
      ]
    }
  },
  "312": {
    "explanation": "Aura は <lightning:flow>、LWC は <lightning-flow> です。Auraの例では該当部品に aura:id を付けて検索し、startFlow() にフローの API 参照名を渡します。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-flow-cmp.html",
    "lesson": {
      "primer": "Flow Builderで作ったフローを、Aura の画面内で再生する部品を探します。",
      "why": "Aura は <lightning:flow>、LWC は <lightning-flow> です。Auraの例では該当部品に aura:id を付けて検索し、startFlow() にフローの API 参照名を渡します。",
      "options": [
        {
          "reason": "ハイフンでつなぐこれはLWC側の名前です。"
        },
        {
          "reason": "aura 名前空間の flow という標準タグではありません。"
        },
        {
          "reason": "Aura の lightning 名前空間にある正しい部品です。"
        },
        {
          "reason": "aura:flow は重複する表記で、Aura の標準フロー部品の名前ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Aura コンポーネントにフローを埋め込む",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-flow-cmp.html"
        }
      ]
    }
  },
  "315": {
    "explanation": "画面に50件だけ表示しても、コントローラーの通常の変数に全件を持たせると、その一覧も保存対象になり、容量を超えることがあります。必要なページの分だけ読み込み、次の操作で取り直せる一覧には transient を付けると、取得する件数と保存するデータ量の両方を抑えられます。",
    "detail": "検索結果が12,000件あり、1ページに50件ずつ表示する場合を考えます。レコードを ID の昇順に並べ、次のページでは前のページの最後の ID より大きいものを同じ順序で50件取得します。検索条件と最後の ID を覚えておけば、前の50件を一覧ごと保存せずに続きが読めます。",
    "takeaway": "容量のエラーでは、次の操作までどのデータを保存するかを確認します。ページ送りの方法を選ぶときは、最後のレコードまで到達できるかも確認しましょう。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-best-practices-perf-view-state.html",
    "lesson": {
      "primer": "この問題では、Visualforce で大量のレコードを扱うときに、画面が保持するデータをどう減らすかを考えます。検索結果の「次へ」を押した後も、入力した検索条件を画面に残したいとします。Visualforce は画面を復元するため、入力値や、画面の処理を担当する Apex コントローラーの変数などを保存します。これがビューステートです。",
      "comparison": {
        "caption": "この問題で登場する3つの上限",
        "columns": [
          "対象",
          "上限",
          "何を数えるか"
        ],
        "rows": [
          [
            "ビューステート",
            "170 KB",
            "画面の復元に使うデータの容量"
          ],
          [
            "StandardSetController",
            "10,000件",
            "1つのコントローラーが扱える結果全体の件数"
          ],
          [
            "SOQL の OFFSET",
            "2,000件",
            "検索結果の先頭から読み飛ばせる件数"
          ]
        ]
      },
      "why": "画面に50件だけ表示しても、コントローラーの通常の変数に全件を持たせると、その一覧も保存対象になり、容量を超えることがあります。必要なページの分だけ読み込み、次の操作で取り直せる一覧には transient を付けると、取得する件数と保存するデータ量の両方を抑えられます。",
      "example": "検索結果が12,000件あり、1ページに50件ずつ表示する場合を考えます。レコードを ID の昇順に並べ、次のページでは前のページの最後の ID より大きいものを同じ順序で50件取得します。検索条件と最後の ID を覚えておけば、前の50件を一覧ごと保存せずに続きが読めます。",
      "exampleTable": {
        "caption": "12,000件を50件ずつ順に読む例",
        "columns": [
          "画面",
          "今回取得する範囲",
          "取得件数"
        ],
        "rows": [
          [
            "1ページ目",
            "先頭から50件目まで",
            "50件"
          ],
          [
            "2ページ目",
            "51〜100件目",
            "50件"
          ],
          [
            "201ページ目",
            "10,001〜10,050件目",
            "50件"
          ],
          [
            "240ページ目",
            "11,951〜12,000件目",
            "50件"
          ]
        ]
      },
      "codeLabel": "取引先一覧をビューステートの保存対象から外す例",
      "code": "public transient List<Account> accounts { get; set; }",
      "syntax": {
        "caption": "変数の宣言を読み解く",
        "columns": [
          "コード",
          "意味"
        ],
        "rows": [
          [
            "List<Account>",
            "複数の取引先レコードを入れるリストの型です。"
          ],
          [
            "accounts",
            "画面に表示する取引先の一覧を入れるプロパティ名です。"
          ],
          [
            "transient",
            "この一覧をビューステートに保存しません。次のリクエストでも必要なら、改めて取得します。"
          ]
        ]
      },
      "caution": "「該当する候補」の StandardSetController は、1ページの表示を50件にしても結果全体の上限が10,000件です。12,000件すべてを順に見るには、上の例のようにデータの取得範囲を分ける必要があります。",
      "options": [
        {
          "verdict": "読み飛ばせる件数に上限",
          "reason": "JavaScript Remoting はビューステートを送らずに Apex を呼び出せます。ただし、50件ずつの42ページ目には先頭の2,050件を読み飛ばす必要があり、OFFSET の上限2,000件を超えます。"
        },
        {
          "verdict": "結果が1万件以内なら有効",
          "reason": "StandardSetController は検索結果をページに分けて表示できます。10,000件を超える結果を渡すと、QueryLocator では例外が発生し、List では上限を超えた分が切り捨てられます。"
        },
        {
          "verdict": "根拠が不足",
          "reason": "原文の OffaetController という名前の標準コントローラーは公式資料で確認できません。独自のクラスを想定する場合も、何件ずつ取得し、どこまで保存するかが判断に必要です。"
        },
        {
          "verdict": "実装条件を満たせば有効",
          "reason": "遅延読み込みは、必要になったときに必要な分を取得する方法です。一時的な List を transient として宣言し、次のページを開くたびにその分だけ読み込めば、一覧がビューステートに蓄積するのを防げます。"
        }
      ],
      "reading": [
        {
          "label": "ビューステートの容量と transient",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-best-practices-perf-view-state.html"
        },
        {
          "label": "StandardSetController の件数制限",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-standardsetcontroller.html"
        },
        {
          "label": "SOQL の OFFSET",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-offset.html"
        }
      ]
    }
  },
  "323": {
    "explanation": "対象オブジェクトの standardController を <apex:page> に指定します。商談なら standardController=\"Opportunity\" です。別のロジックが要るときにだけ extensions を追加します。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers",
    "lesson": {
      "primer": "標準の［表示］ボタンから既存の1レコードを表示する画面を置き換える話です。リスト画面で複数レコードを扱う場面とは別です。",
      "why": "対象オブジェクトの standardController を <apex:page> に指定します。商談なら standardController=\"Opportunity\" です。別のロジックが要るときにだけ extensions を追加します。",
      "options": [
        {
          "reason": "一覧のページ送り向けです。特定の商談1件を表示する標準アクションには不要です。"
        },
        {
          "reason": "独自の変数を初期化しても、対象オブジェクトの標準コントローラーの指定にはなりません。"
        },
        {
          "reason": "拡張クラスのコンストラクターは追加処理が必要なときの方法です。上書きに必要なページ宣言そのものではありません。"
        },
        {
          "reason": "商談IDを受け取る商談の標準コントローラーが、1件のデータを画面に提供します。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce 標準コントローラーを使用する",
          "href": "https://trailhead.salesforce.com/content/learn/modules/visualforce_fundamentals/visualforce_standard_controllers"
        }
      ],
      "code": "<apex:page standardController=\"Opportunity\"> ... </apex:page>",
      "codeLabel": "構文例"
    }
  },
  "324": {
    "explanation": "getRecordTypeInfos() はケースのレコードタイプの定義を、getPicklistValues() は Status 項目の選択項目を返します。ただし現在のユーザー向けに絞るには RecordTypeInfo.isAvailable() を確認し、状況値を特定のレコードタイプやサポートプロセスに合わせるには、レコードタイプ指定に対応する仕組みを使います。",
    "link": "https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-picklist-values.html",
    "lesson": {
      "primer": "作ったケースのデータを並べるのではなく、組織にある入力ルールの定義を調べる問題です。一度も使われていないレコードタイプや状況値も、定義には存在し得ます。",
      "why": "getRecordTypeInfos() はケースのレコードタイプの定義を、getPicklistValues() は Status 項目の選択項目を返します。ただし現在のユーザー向けに絞るには RecordTypeInfo.isAvailable() を確認し、状況値を特定のレコードタイプやサポートプロセスに合わせるには、レコードタイプ指定に対応する仕組みを使います。",
      "options": [
        {
          "reason": "オブジェクトの定義からレコードタイプの情報を取得できます。現在のユーザーに選択可能かどうかは別に確認します。"
        },
        {
          "reason": "既存ケースから得たレコードタイプは、まだ使われていない定義を含みません。"
        },
        {
          "reason": "Status 項目の定義を参照できます。実装では有効な値の判定や、特定のレコードタイプで選べる値の絞り込みを別に考えます。"
        },
        {
          "reason": "既存レコードに入った値だけが見えるため、未使用の選択肢は拾えません。"
        }
      ],
      "reading": [
        {
          "label": "レコードタイプ別の選択リスト値を取得",
          "href": "https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-picklist-values.html"
        }
      ],
      "example": "ケースのレコードタイプに「サポートA」と「サポートB」があって、別々のサポートプロセスが設定されている場合、Status 項目自体の定義を読んだ結果と、各画面で選べる値が同じとは限りません。"
    }
  },
  "325": {
    "explanation": "getter は値をページに渡します。Visualforce は getter/setter を呼ぶ順番や回数を保証しないので、「先に別の getter が動いていること」を前提にしません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-methods.html",
    "lesson": {
      "primer": "画面に値を出すのは getter、入力を受け取るのは setter です。処理を実行するボタンは別のアクションメソッドにつながります。",
      "why": "getter は値をページに渡します。Visualforce は getter/setter を呼ぶ順番や回数を保証しないので、「先に別の getter が動いていること」を前提にしません。",
      "options": [
        {
          "reason": "Visualforce が値を必要としたときに呼ぶため、順序や回数に頼らない実装にします。"
        },
        {
          "reason": "通常、ページが参照できる公開プロパティを用意します。常に global である必要はありません。"
        },
        {
          "reason": "表示専用なら getter だけでよく、対応する setter が必須ではありません。"
        },
        {
          "reason": "getter は受け取る側ではなく、コントローラーからページに値を返す側です。"
        }
      ],
      "reading": [
        {
          "label": "Visualforce の getter と setter",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-methods.html"
        }
      ]
    }
  },
  "326": {
    "explanation": "公式の段階は Capture、Bubble、Default の3つです。提示候補の中で公式名に当てはまるのは Default と Bubble です。",
    "link": "https://developer.salesforce.com/docs/platform/aura-platform/guide/events-application-handling-phases.html",
    "lesson": {
      "primer": "Aura のアプリケーションイベントは受け手を探して渡す過程が段階に分かれています。LWC のDOMイベントの設定を答える問題ではありません。",
      "why": "公式の段階は Capture、Bubble、Default の3つです。提示候補の中で公式名に当てはまるのは Default と Bubble です。",
      "options": [
        {
          "reason": "提示された語は公式の段階名ではありません。残る正しい段階名は Capture です。"
        },
        {
          "reason": "Default は、アプリケーションイベントでサポートされるフェーズです。"
        },
        {
          "reason": "Bubble は、イベントを発生元から上方向へたどって扱うフェーズです。"
        },
        {
          "reason": "この語はフェーズ名ではありません。イベントを生成・発行するAPIとは区別します。"
        }
      ],
      "reading": [
        {
          "label": "Aura アプリケーションイベントのフェーズ",
          "href": "https://developer.salesforce.com/docs/platform/aura-platform/guide/events-application-handling-phases.html"
        }
      ]
    }
  },
  "2": {
    "explanation": "超過前の Limits 計測を提案する項目が出題意図に最も近いですが、DML 文の回数を監視する正確な選択肢はありません。Limits.getDMLStatements() と Limits.getLimitDMLStatements() を比較します。getDMLRows() は行数用です。",
    "detail": "200件を1回の update で保存すると DML 文は1回、処理行数は200行です。追加処理を実行する前に必要な回数と残り回数を比較します。利用者の保存を止めて案内する仕様なら、未保存の対象に addError() を付ける方針が考えられます。",
    "takeaway": "超過してから捕捉するのではなく、超過前に該当単位を計測する。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-limits.html",
    "lesson": {
      "why": "超過前の Limits 計測を提案する項目が出題意図に最も近いですが、DML 文の回数を監視する正確な選択肢はありません。Limits.getDMLStatements() と Limits.getLimitDMLStatements() を比較します。getDMLRows() は行数用です。",
      "example": "200件を1回の update で保存すると DML 文は1回、処理行数は200行です。追加処理を実行する前に必要な回数と残り回数を比較します。利用者の保存を止めて案内する仕様なら、未保存の対象に addError() を付ける方針が考えられます。",
      "options": [
        {
          "reason": "ガバナ制限超過は catch できません。同じトランザクションで処理を続けて通知する前提が成立しません。"
        },
        {
          "reason": "画面遷移は制限の計測方法ではありません。トリガーはインポートや API の保存からも実行されます。"
        },
        {
          "reason": "上限に達する前に確認する方針は近いですが、このメソッドで数えるのは DML の処理行数です。DML 文の回数は getDMLStatements() で確認します。",
          "verdict": "原文は行数用"
        },
        {
          "reason": "上限を超えた後に Apex でエラーを組み立てて表示する方法ではありません。防止策は超過前に実行します。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-limits.html"
        }
      ]
    }
  },
  "60": {
    "explanation": "取引先責任者を外側の FROM Contact で取得し、親は Account.Industry、子の応募は SELECT 内のサブクエリでたどります。Account.Industry と子サブクエリを組み合わせる項目が意図に近いですが、子リレーション名の表記と引用符を補う必要があります。",
    "detail": "子リレーションが Job_Applications と設定されている例: SELECT Id, (SELECT Id FROM Job_Applications__r) FROM Contact WHERE Account.Industry = 'Technology'。応募0件でも、業界条件を満たす取引先責任者は子リストが空の状態で返ります。",
    "takeaway": "WHERE の親参照と、SELECT 内の子サブクエリを区別する。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-custom-objects.html",
    "lesson": {
      "why": "取引先責任者を外側の FROM Contact で取得し、親は Account.Industry、子の応募は SELECT 内のサブクエリでたどります。Account.Industry と子サブクエリを組み合わせる項目が意図に近いですが、子リレーション名の表記と引用符を補う必要があります。",
      "example": "子リレーションが Job_Applications と設定されている例: SELECT Id, (SELECT Id FROM Job_Applications__r) FROM Contact WHERE Account.Industry = 'Technology'。応募0件でも、業界条件を満たす取引先責任者は子リストが空の状態で返ります。",
      "options": [
        {
          "reason": "親のパスと子サブクエリの形は合っています。カスタムの子リレーションは実際の API 名を確認し、例では __r を使います。"
        },
        {
          "reason": "Contact から単一の親をたどる関係名は Account です。Accounts.Industry は使いません。"
        },
        {
          "reason": "親の関係名に加えて、子サブクエリに子オブジェクト名風の表記を使っている点が不適切です。"
        },
        {
          "reason": "Account.Industry は正しい方向ですが、子サブクエリの FROM はカスタムオブジェクト名ではなく子リレーション名です。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-custom-objects.html"
        }
      ]
    }
  },
  "88": {
    "explanation": "型とブラケットを直した前提で、最初の SOQL が1回、ループの内側が取引先1件につき1回です。取引先が最大5件なので最大6回。未修正のコードは構文エラーです。",
    "detail": "取引先が0件でも外側のクエリは1回、3件なら合計4回です。連絡先が0件だった内側のクエリも1回に数えます。実装では取引先 ID を集めて Contact を WHERE AccountId IN :accountIds でまとめて取得できます。",
    "takeaway": "返却行数ではなく、クエリが実行された回数を数える。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html",
    "lesson": {
      "why": "型とブラケットを直した前提で、最初の SOQL が1回、ループの内側が取引先1件につき1回です。取引先が最大5件なので最大6回。未修正のコードは構文エラーです。",
      "example": "取引先が0件でも外側のクエリは1回、3件なら合計4回です。連絡先が0件だった内側のクエリも1回に数えます。実装では取引先 ID を集めて Contact を WHERE AccountId IN :accountIds でまとめて取得できます。",
      "options": [
        {
          "reason": "内側の最大5回だけを数えており、最初の1回を含めていません。"
        },
        {
          "reason": "外側1回と内側最大5回で、最大6回です。"
        },
        {
          "reason": "内側に SOQL が一つ書かれていても、ループの各回で実行されます。"
        },
        {
          "reason": "1回になるのは取引先が0件でループに入らない場合で、最大ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html"
        }
      ]
    }
  },
  "129": {
    "explanation": "SOQL を List<Account> に代入すると、0件でも例外ではなく空リストです。isEmpty() を確認して理由が分かるカスタム例外を投げます。catch が握りつぶす実装なら後続処理は続く点に注意します。",
    "detail": "代入直後に if (retrieveRecords.isEmpty()) { throw new RecordNotFoundException('対象なし'); } と判定します。呼び出し元まで失敗を伝えたいときは、その例外をそこで捕捉しないか、捕捉後に再スローします。",
    "takeaway": "0件という業務上の失敗と、リストの範囲外アクセスというプログラム不具合を分ける。",
    "link": "https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_exception_custom.htm",
    "lesson": {
      "why": "SOQL を List<Account> に代入すると、0件でも例外ではなく空リストです。isEmpty() を確認して理由が分かるカスタム例外を投げます。catch が握りつぶす実装なら後続処理は続く点に注意します。",
      "example": "代入直後に if (retrieveRecords.isEmpty()) { throw new RecordNotFoundException('対象なし'); } と判定します。呼び出し元まで失敗を伝えたいときは、その例外をそこで捕捉しないか、捕捉後に再スローします。",
      "options": [
        {
          "reason": "空リストを明示的に判定し、業務上のエラー理由を伝えられます。"
        },
        {
          "reason": "assert は不変条件などを検証する手段です。予想される業務条件を呼び出し元に伝えるなら、意味のある例外型を選びます。"
        },
        {
          "reason": "要素が存在しないのを利用して ListException を発生させる方法では、失敗の意図が伝わりません。"
        },
        {
          "reason": "単一レコードへの代入は0件だけでなく複数件でも QueryException になり、リスト取得という要件も失います。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_exception_custom.htm"
        }
      ]
    }
  },
  "141": {
    "explanation": "before update では Trigger.new の項目に代入するだけで、現在の保存に反映されます。別のリストへ add してもレコードは同じ参照なので、内部で update すると禁止された DML により SObjectException が発生します。選択肢にはありません。",
    "detail": "Email が old@example.com から new@example.com に変わる場合、Trigger.oldMap の old@example.com を Prior_Email__c に設定するところまでが必要です。Email が変わらなければ update の分岐に入らないため、この失敗は発生しません。",
    "takeaway": "before トリガーで現在保存中のレコードを変更するときは直接代入し、同じレコードに DML しない。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-context-variables-considerations.html",
    "lesson": {
      "why": "before update では Trigger.new の項目に代入するだけで、現在の保存に反映されます。別のリストへ add してもレコードは同じ参照なので、内部で update すると禁止された DML により SObjectException が発生します。選択肢にはありません。",
      "example": "Email が old@example.com から new@example.com に変わる場合、Trigger.oldMap の old@example.com を Prior_Email__c に設定するところまでが必要です。Email が変わらなければ update の分岐に入らないため、この失敗は発生しません。",
      "options": [
        {
          "reason": "提示コードで失敗の直接原因となるのは null の参照ではなく、現在保存中のレコードに対する update です。"
        },
        {
          "reason": "禁止は実行時の問題です。update 文そのものは Apex の構文として認識されます。"
        },
        {
          "reason": "失敗したトリガーを呼び出した側の DML で例外が報告されることはありますが、トリガー内部の当該行の原因とは区別します。"
        },
        {
          "reason": "DML 回数を使い切ったケースではありません。対象レコードが1件でも、禁止された update で失敗します。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-context-variables-considerations.html"
        }
      ]
    }
  },
  "164": {
    "explanation": "CPU 使用量を監視する選択肢が最も適切です。正式名は System.Limits で、getCpuTime() の消費ミリ秒と getLimitCpuTime() の上限を比較できます。監視は超過の防止策そのものではありません。",
    "detail": "SOQL と DML をまとめても、レコードごとの重いループで CPU を使い切ることがあります。まず計算量を減らし、大量処理を分割できる要件なら Batch Apex を検討します。分割した場合、全件を一括ロールバックする設計とは異なります。",
    "takeaway": "CPU・SOQL・DML は別々の上限。Savepoint で元に戻せても CPU の消費は取り消せない。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-limits.html",
    "lesson": {
      "why": "CPU 使用量を監視する選択肢が最も適切です。正式名は System.Limits で、getCpuTime() の消費ミリ秒と getLimitCpuTime() の上限を比較できます。監視は超過の防止策そのものではありません。",
      "example": "SOQL と DML をまとめても、レコードごとの重いループで CPU を使い切ることがあります。まず計算量を減らし、大量処理を分割できる要件なら Batch Apex を検討します。分割した場合、全件を一括ロールバックする設計とは異なります。",
      "options": [
        {
          "reason": "Savepoint はロールバックの目印です。CPU を計測したりリセットしたりできません。"
        },
        {
          "reason": "部分成功オプションはレコード単位の DML 失敗を扱うもので、CPU 上限を解除しません。"
        },
        {
          "reason": "参照専用の仕組みであり、更新が必要な設問と両立しません。CPU 監視にもなりません。"
        },
        {
          "reason": "Limits で CPU の使用状況を測定できます。処理削減や分割の判断材料になるため、選択肢の中ではこれです。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-limits.html"
        }
      ]
    }
  },
  "178": {
    "explanation": "throw new を使う2つの選択肢が意図された形です。Apex のカスタム例外は extends Exception で宣言し、throw new でインスタンスを作って投げます。原文の宣言の括弧とメッセージ付き選択肢の引用符をそのまま使うとコンパイルできません。",
    "detail": "public class RecordNotFoundException extends Exception {} と宣言し、throw new RecordNotFoundException('問題が発生しました'); または throw new RecordNotFoundException(); と書きます。",
    "takeaway": "クラスは extends Exception、投げる値は new で作った例外インスタンス。",
    "link": "https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_exception_custom.htm",
    "lesson": {
      "why": "throw new を使う2つの選択肢が意図された形です。Apex のカスタム例外は extends Exception で宣言し、throw new でインスタンスを作って投げます。原文の宣言の括弧とメッセージ付き選択肢の引用符をそのまま使うとコンパイルできません。",
      "example": "public class RecordNotFoundException extends Exception {} と宣言し、throw new RecordNotFoundException('問題が発生しました'); または throw new RecordNotFoundException(); と書きます。",
      "options": [
        {
          "reason": "メッセージ付きコンストラクタでインスタンス化できます。実コードでは半角の単一引用符を使います。"
        },
        {
          "reason": "引数なしのコンストラクタでもインスタンスを作って投げられます。"
        },
        {
          "reason": "new がなく、例外インスタンスを生成する Apex の書き方になっていません。"
        },
        {
          "reason": "引数なしでも new は必要です。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_exception_custom.htm"
        }
      ]
    }
  },
  "189": {
    "explanation": "原文のまま使えるのは If(Trigger.isInsert) dowork(); です。if は、括弧の中が true のときだけ直後の処理を実行します。Trigger.isInsert は新規登録なら true、更新や削除なら false を返すので、条件に使えます。",
    "detail": "取引先の新規登録と更新の両方で動くトリガーを考えます。初回のフォロー用の ToDo を作る処理を dowork() にまとめたとします。登録時だけ呼び出せば、後で電話番号を直しても、同じ目的の ToDo を作らずに済みます。",
    "takeaway": "「登録時だけ実行する」なら if (Trigger.isInsert)、「取引先を1件ずつ取り出す」なら for (Account t : Trigger.new) を使います。トリガーの実行中かを調べる変数は Trigger.isExecuting です。",
    "link": "https://trailhead.salesforce.com/ja/content/learn/modules/apex_triggers/apex_triggers_intro",
    "lesson": {
      "primer": "この問題では、dowork() を呼び出せる書き方を選びます。トリガーとは、レコードの登録や更新などに応じて自動で動く Apex のプログラムです。何がきっかけで動いたか、どのレコードが対象かは、Salesforce が用意する「コンテキスト変数」でわかります。",
      "comparison": {
        "caption": "トリガーから読み取れる情報",
        "columns": [
          "変数",
          "わかること"
        ],
        "rows": [
          [
            "Trigger.isInsert",
            "新規登録がきっかけか"
          ],
          [
            "Trigger.isUpdate",
            "更新がきっかけか"
          ],
          [
            "Trigger.isDelete",
            "削除がきっかけか"
          ],
          [
            "Trigger.isBefore",
            "レコードを保存する前の処理か"
          ],
          [
            "Trigger.isAfter",
            "レコードを保存した後の処理か"
          ],
          [
            "Trigger.isExecuting",
            "現在トリガーの中で処理しているか"
          ],
          [
            "Trigger.new",
            "登録や更新の対象となる、新しい状態のレコードの一覧"
          ]
        ]
      },
      "why": "原文のまま使えるのは If(Trigger.isInsert) dowork(); です。if は、括弧の中が true のときだけ直後の処理を実行します。Trigger.isInsert は新規登録なら true、更新や削除なら false を返すので、条件に使えます。",
      "example": "取引先の新規登録と更新の両方で動くトリガーを考えます。初回のフォロー用の ToDo を作る処理を dowork() にまとめたとします。登録時だけ呼び出せば、後で電話番号を直しても、同じ目的の ToDo を作らずに済みます。",
      "exampleTable": {
        "caption": "同じ if 文を操作ごとに読み解く",
        "columns": [
          "取引先への操作",
          "Trigger.isInsert",
          "dowork()"
        ],
        "rows": [
          [
            "新しく登録する",
            "true",
            "呼び出す"
          ],
          [
            "電話番号を更新する",
            "false",
            "呼び出さない"
          ]
        ]
      },
      "codeLabel": "新規登録の場合だけ実行する例（波括弧で処理の範囲を示しています）",
      "code": "if (Trigger.isInsert) {\n    dowork();\n}",
      "syntax": {
        "caption": "if と for の括弧の読み方",
        "columns": [
          "書き方",
          "意味"
        ],
        "rows": [
          [
            "if (Trigger.isInsert)",
            "条件を調べます。結果は true または false のどちらかです。"
          ],
          [
            "for (Account t : Trigger.new)",
            "取引先の一覧から1件ずつ取り出し、そのレコードをループ内で t と呼びます。"
          ]
        ]
      },
      "caution": "「該当する候補」に含まれる Trigger.isRunning は、Apex のトリガーで使える変数名ではありません。正式な Trigger.isExecuting は、更新で動いたトリガーの中でも true になります。",
      "options": [
        {
          "verdict": "型の指定に誤り",
          "reason": "For(Trigger.isInsert t: Trigger.new) の t の前には、1件分のレコードの型が必要です。取引先なら Account と書きます。Trigger.isInsert は真偽値を返すため、この位置には使えません。"
        },
        {
          "verdict": "原文のまま有効",
          "reason": "If(Trigger.isInsert) は新規登録かどうかを調べます。条件の後に続く文が dowork(); の1つだけなので、原文のように波括弧を省略できます。"
        },
        {
          "verdict": "変数名に誤り",
          "reason": "If(Trigger.isRunning) は、条件として指定した変数が存在しないためコンパイルできません。トリガーの実行中かを調べる場合は If(Trigger.isExecuting) と書けます。"
        },
        {
          "verdict": "変数名と型に誤り",
          "reason": "For(Trigger.isRunning t: Trigger.new) には2つの問題があります。isRunning は存在せず、isExecuting に直しても真偽値を返すため、t の型を指定できません。"
        }
      ],
      "reading": [
        {
          "label": "Trailhead｜トリガーとコンテキスト変数",
          "href": "https://trailhead.salesforce.com/ja/content/learn/modules/apex_triggers/apex_triggers_intro"
        },
        {
          "label": "Trailhead｜複数のレコードを処理する例",
          "href": "https://trailhead.salesforce.com/content/learn/modules/apex_triggers/apex_triggers_bulk"
        },
        {
          "label": "Apex の条件分岐と繰り返し",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html"
        }
      ]
    }
  },
  "198": {
    "explanation": "超過前の Limits 計測を提案する項目が出題意図に最も近いですが、DML 文の回数を監視する正確な選択肢はありません。Limits.getDMLStatements() と Limits.getLimitDMLStatements() を比較します。getDMLRows() は行数用です。",
    "detail": "200件を1回の update で保存すると DML 文は1回、処理行数は200行です。追加処理を実行する前に必要な回数と残り回数を比較します。利用者の保存を止めて案内する仕様なら、未保存の対象に addError() を付ける方針が考えられます。",
    "takeaway": "超過してから捕捉するのではなく、超過前に該当単位を計測する。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-limits.html",
    "lesson": {
      "why": "超過前の Limits 計測を提案する項目が出題意図に最も近いですが、DML 文の回数を監視する正確な選択肢はありません。Limits.getDMLStatements() と Limits.getLimitDMLStatements() を比較します。getDMLRows() は行数用です。",
      "example": "200件を1回の update で保存すると DML 文は1回、処理行数は200行です。追加処理を実行する前に必要な回数と残り回数を比較します。利用者の保存を止めて案内する仕様なら、未保存の対象に addError() を付ける方針が考えられます。",
      "options": [
        {
          "reason": "ガバナ制限超過は catch できません。同じトランザクションで処理を続けて通知する前提が成立しません。"
        },
        {
          "reason": "画面遷移は制限の計測方法ではありません。トリガーはインポートや API の保存からも実行されます。"
        },
        {
          "reason": "上限に達する前に確認する方針は近いですが、このメソッドで数えるのは DML の処理行数です。DML 文の回数は getDMLStatements() で確認します。",
          "verdict": "原文は行数用"
        },
        {
          "reason": "上限を超えた後に Apex でエラーを組み立てて表示する方法ではありません。防止策は超過前に実行します。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-limits.html"
        }
      ]
    }
  },
  "237": {
    "explanation": "クラスを Apex REST リソースとして公開するのは @RestResource です。global クラスに付け、実際の HTTP 操作は static メソッドに @HttpGet、@HttpPost などを付けて明示します。",
    "detail": "@RestResource(urlMapping='/myService/*') と指定すると、ベースの /services/apexrest/ の下にパスが作られます。元の URL 例にある余計な空白とワイルドカードの崩れは、実装時に補正します。",
    "takeaway": "クラスの公開パスと、HTTP 操作を受けるメソッドの注釈は別。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-rest-resource.html",
    "lesson": {
      "why": "クラスを Apex REST リソースとして公開するのは @RestResource です。global クラスに付け、実際の HTTP 操作は static メソッドに @HttpGet、@HttpPost などを付けて明示します。",
      "example": "@RestResource(urlMapping='/myService/*') と指定すると、ベースの /services/apexrest/ の下にパスが作られます。元の URL 例にある余計な空白とワイルドカードの崩れは、実装時に補正します。",
      "options": [
        {
          "reason": "Lightning から Apex メソッドを呼び出す注釈で、Apex REST の URL は公開しません。"
        },
        {
          "reason": "Visualforce の JavaScript Remoting 用で、REST リソースの公開ではありません。"
        },
        {
          "reason": "Apex REST のクラス公開に使う標準注釈ではありません。"
        },
        {
          "reason": "クラスを Apex REST のエンドポイントとして公開する注釈です。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-rest-resource.html"
        }
      ]
    }
  },
  "239": {
    "explanation": "外部 SOAP クライアントに公開するのは、global クラスの webservice static メソッドです。内部メソッドは private static のままで構いません。原文には必要条件をすべて満たす完全な宣言がありません。",
    "detail": "たとえば global class HeaderService { private static Boolean isValid() { return true; } webservice static String updateHeader() { return isValid() ? 'OK' : 'NG'; } }。公開されるのは webservice 指定のメソッドであり、private の補助メソッドではありません。",
    "takeaway": "SOAP は global class + webservice static、Apex REST は @RestResource と HTTP 注釈。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-web-services-methods-considerations.html",
    "lesson": {
      "why": "外部 SOAP クライアントに公開するのは、global クラスの webservice static メソッドです。内部メソッドは private static のままで構いません。原文には必要条件をすべて満たす完全な宣言がありません。",
      "example": "たとえば global class HeaderService { private static Boolean isValid() { return true; } webservice static String updateHeader() { return isValid() ? 'OK' : 'NG'; } }。公開されるのは webservice 指定のメソッドであり、private の補助メソッドではありません。",
      "options": [
        {
          "reason": "外側は global ですが、公開メソッドに webservice static がありません。"
        },
        {
          "reason": "クラスに webservice を置いても global クラスにはならず、公開メソッドにも webservice がありません。"
        },
        {
          "reason": "メソッドの webservice static は合っていますが、クラスは global と宣言する必要があります。"
        },
        {
          "reason": "外側と補助メソッドが合っていても、公開対象のメソッド宣言が原文にありません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-web-services-methods-considerations.html"
        }
      ]
    }
  },
  "248": {
    "explanation": "before insert で Trigger.new 全体を検証メソッドへ渡す選択肢が出題意図に合います。失敗した各レコードに addError() を付けます。引数を渡すだけでは、検証メソッドがエラーを設定する仕様でない限り保存は止まりません。",
    "detail": "3件のうち2件目だけが条件違反なら、検証メソッドで2件目に addError() を設定します。呼び出し元が部分成功を許す場合はほかを保存できますが、全件成功を要求する場合はその DML 操作全体が失敗します。",
    "takeaway": "事前検証は before が自然。after の addError() も保存を失敗させられるため、before だけが可能という説明は誤り。",
    "link": "https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/api/apex_triggers_exceptions.htm",
    "lesson": {
      "why": "before insert で Trigger.new 全体を検証メソッドへ渡す選択肢が出題意図に合います。失敗した各レコードに addError() を付けます。引数を渡すだけでは、検証メソッドがエラーを設定する仕様でない限り保存は止まりません。",
      "example": "3件のうち2件目だけが条件違反なら、検証メソッドで2件目に addError() を設定します。呼び出し元が部分成功を許す場合はほかを保存できますが、全件成功を要求する場合はその DML 操作全体が失敗します。",
      "options": [
        {
          "reason": "検証メソッドが addError() を呼べば after insert でも失敗させられます。ただし、保存前チェックを行う設計としては before insert を選びます。"
        },
        {
          "reason": "対象の Trigger.new の各レコードを取得していません。原文のままでは addError() の対象が定義されていません。"
        },
        {
          "reason": "タイミングは適切ですが、各レコードを取得せず、原文のままでは addError() の対象が定義されていません。"
        },
        {
          "reason": "保存前に全件を検証メソッドへ渡すため、個別レコードを失敗させる設計にできます。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/api/apex_triggers_exceptions.htm"
        }
      ]
    }
  },
  "250": {
    "explanation": "文字列の適切なエスケープと値のバインドが出題意図です。入力を SOQL の値としてバインドするのが第一候補。エスケープは動的 SOQL の単一引用符付き文字列リテラルへ連結する、その用途に限って有効です。原文の引用符の崩れは実コードでは補正が必要です。",
    "detail": "静的 SOQL なら String pattern = '%' + name + '%'; に続けて [SELECT Id FROM Account WHERE Name LIKE :pattern] と書きます。入力の % や _ を単なる文字として扱いたい場合は LIKE のワイルドカードの扱いも別に検討します。",
    "takeaway": "ユーザー入力をクエリ構造と分ける。項目名や並び順などの動的な構造には許可リストを使う。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/secure-serverside-development/mitigate-soql-injection",
    "lesson": {
      "why": "文字列の適切なエスケープと値のバインドが出題意図です。入力を SOQL の値としてバインドするのが第一候補。エスケープは動的 SOQL の単一引用符付き文字列リテラルへ連結する、その用途に限って有効です。原文の引用符の崩れは実コードでは補正が必要です。",
      "example": "静的 SOQL なら String pattern = '%' + name + '%'; に続けて [SELECT Id FROM Account WHERE Name LIKE :pattern] と書きます。入力の % や _ を単なる文字として扱いたい場合は LIKE のワイルドカードの扱いも別に検討します。",
      "options": [
        {
          "reason": "入力をクエリ文字列にそのまま連結しており、防御にはなりません。"
        },
        {
          "reason": "正しい引用符で組み立てた文字列リテラルの中では、escapeSingleQuotes で引用符を処理できます。すべての動的入力に十分な対策ではありません。"
        },
        {
          "reason": "検索パターンを構文ではなく値として渡せます。原文の外側の空白や引用符には注意します。"
        },
        {
          "reason": "提示の noQuotes() は標準 String メソッドではなく、防御として成立しません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://trailhead.salesforce.com/content/learn/modules/secure-serverside-development/mitigate-soql-injection"
        }
      ]
    }
  },
  "266": {
    "explanation": "Gym__c を1件の親として返し、関連する Trainer__c を子サブクエリで取得します。内側の FROM に子リレーションを指定する形が出題意図です。オブジェクト API 名でなく、参照項目に設定された子リレーション名を指定します。",
    "detail": "子リレーションが Trainers の例: SELECT Id, (SELECT Id FROM Trainers__r) FROM Gym__c WHERE Name = 'Viridian City Gym'。トレーナーを外側の FROM にすると、ジム自体を親レコードとして返さず、トレーナー0件ならそのジムも返りません。",
    "takeaway": "親1件に子一覧を載せるときは、親を外側、子リレーションを内側に書く。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-custom-objects.html",
    "lesson": {
      "why": "Gym__c を1件の親として返し、関連する Trainer__c を子サブクエリで取得します。内側の FROM に子リレーションを指定する形が出題意図です。オブジェクト API 名でなく、参照項目に設定された子リレーション名を指定します。",
      "example": "子リレーションが Trainers の例: SELECT Id, (SELECT Id FROM Trainers__r) FROM Gym__c WHERE Name = 'Viridian City Gym'。トレーナーを外側の FROM にすると、ジム自体を親レコードとして返さず、トレーナー0件ならそのジムも返りません。",
      "options": [
        {
          "reason": "内側の FROM には子のオブジェクト名・項目名ではなく子リレーション名を指定します。"
        },
        {
          "reason": "親から子を取る形は正しいです。API 名の __r と名称の空白は実際の設定・値に合わせます。"
        },
        {
          "reason": "子を取得して親で絞り込む方向であり、親 Gym レコードと子の一覧を返す要件とは異なります。"
        },
        {
          "reason": "カスタムオブジェクト名を子サブクエリの FROM に直接入れることはできません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-custom-objects.html"
        }
      ]
    }
  },
  "285": {
    "explanation": "正しい構造は Contact を外側に置き、Account.Industry で絞り、子リレーションを SELECT 内のサブクエリで取得する形です。Job_Application__r を使う項目は子リレーションの方向だけが近く、Accounts.Industry は不正です。原文どおりで動く選択肢はありません。",
    "detail": "SELECT Id, (SELECT Id FROM Job_Applications__r) FROM Contact WHERE Account.Industry = 'Technology'。Job_Applications__r は組織設定の一例で、検証先では実際の子リレーションの API 名を使います。",
    "takeaway": "標準の単一親は Account、カスタムの子一覧は設定された子リレーション名 + __r。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-custom-objects.html",
    "lesson": {
      "why": "正しい構造は Contact を外側に置き、Account.Industry で絞り、子リレーションを SELECT 内のサブクエリで取得する形です。Job_Application__r を使う項目は子リレーションの方向だけが近く、Accounts.Industry は不正です。原文どおりで動く選択肢はありません。",
      "example": "SELECT Id, (SELECT Id FROM Job_Applications__r) FROM Contact WHERE Account.Industry = 'Technology'。Job_Applications__r は組織設定の一例で、検証先では実際の子リレーションの API 名を使います。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-custom-objects.html"
        }
      ]
    }
  },
  "287": {
    "explanation": "出題が狙うのは execute の範囲ごとに制限がリセットされる点です。Batch Apex は範囲ごとにトランザクションが分かれます。非同期用の制限枠を使うという項目も一般論として成立するため、単一選択としては曖昧です。",
    "detail": "1,000件を200件ずつ処理すると execute が5回起動し、各回が独立した枠を持ちます。execute 内の for の1周ごとにリセットされるわけではなく、組織単位の非同期実行割り当ても別に残ります。",
    "takeaway": "リセット単位は execute のチャンク。非同期だから無制限になるわけではない。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.html",
    "lesson": {
      "why": "出題が狙うのは execute の範囲ごとに制限がリセットされる点です。Batch Apex は範囲ごとにトランザクションが分かれます。非同期用の制限枠を使うという項目も一般論として成立するため、単一選択としては曖昧です。",
      "example": "1,000件を200件ずつ処理すると execute が5回起動し、各回が独立した枠を持ちます。execute 内の for の1周ごとにリセットされるわけではなく、組織単位の非同期実行割り当ても別に残ります。",
      "options": [
        {
          "reason": "コンストラクタ実行という理由でガバナ制限が免除されることはありません。"
        },
        {
          "reason": "Batch Apex の execute は非同期であり、非同期の枠を使うという一般論は正しいです。ただし、その枠の中でも同期と同値の制限があり、これだけでは Batch 固有の性質を示しません。",
          "verdict": "一般論として正しい"
        },
        {
          "reason": "処理範囲ごとの execute 呼び出しで制限が新しくなる点が、Batch Apex 固有の要点です。"
        },
        {
          "reason": "各チャンクでも CPU や SOQL などの上限を超えれば失敗します。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.html"
        }
      ]
    }
  },
  "330": {
    "explanation": "複数オブジェクトの全文検索なら SOSL の FIND / RETURNING ですが、「会社名が完全一致する全レコード」とは別の要件です。Lead と Account と Contract では、会社名を見る項目と返す表示項目が同じではありません。原文の選択肢にそのまま使えるものはありません。",
    "detail": "完全一致の要件は、Lead は Company、Account は Name、Contract は Account.Name でそれぞれ SOQL の等価条件にします。返却項目は Lead/Account の Id, Name と、標準 Contract の Id, ContractNumber などに分けます。",
    "takeaway": "全文検索と項目の完全一致を分け、異種オブジェクトの項目名はオブジェクトリファレンスで確認。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-sosl-returning.html",
    "lesson": {
      "why": "複数オブジェクトの全文検索なら SOSL の FIND / RETURNING ですが、「会社名が完全一致する全レコード」とは別の要件です。Lead と Account と Contract では、会社名を見る項目と返す表示項目が同じではありません。原文の選択肢にそのまま使えるものはありません。",
      "example": "完全一致の要件は、Lead は Company、Account は Name、Contract は Account.Name でそれぞれ SOQL の等価条件にします。返却項目は Lead/Account の Id, Name と、標準 Contract の Id, ContractNumber などに分けます。",
      "options": [
        {
          "reason": "全文検索の発想は近いですが、任意の項目に検索語があるだけでは会社名の一致になりません。Contract の返却項目も不適切です。"
        },
        {
          "reason": "実在する検索構文ではありません。会社名を表す項目も全オブジェクト一律に Name ではありません。"
        },
        {
          "reason": "名前グループに絞るだけでは、関連する取引先の名称まで同じ条件で絞る要件を満たしたことになりません。"
        },
        {
          "reason": "SOSL は FIND に検索語を置き、RETURNING にオブジェクトと項目を置きます。この FROM 形式ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-sosl-returning.html"
        }
      ]
    }
  },
  "58": {
    "explanation": "Apex の merge に対応するのは同一種類の Lead、Contact、Case、Account です。主として残す1件と最大2件の重複を、1回で統合します。",
    "detail": "Lead 3件を統合すると主レコードの ID が残り、ほかは削除され、関連レコードは移行対象に応じて主へ付け替わります。重複側の項目値は自動採用されないため、残したい値は主にセットします。",
    "takeaway": "merge は重複側の値を自動採用せず、同一種類を合計3件まで統合する。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html",
    "lesson": {
      "why": "Apex の merge に対応するのは同一種類の Lead、Contact、Case、Account です。主として残す1件と最大2件の重複を、1回で統合します。",
      "example": "Lead 3件を統合すると主レコードの ID が残り、ほかは削除され、関連レコードは移行対象に応じて主へ付け替わります。重複側の項目値は自動採用されないため、残したい値は主にセットします。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html"
        }
      ],
      "options": [
        {
          "reason": "主レコードの値が、重複レコードの値で自動的に上書きされるわけではありません。"
        },
        {
          "reason": "Apex merge に対応する標準オブジェクトの組み合わせです。"
        },
        {
          "reason": "外部 ID を照合キーに使う代表操作は upsert です。merge は主と重複の sObject または ID を指定します。"
        },
        {
          "reason": "主1件＋重複最大2件なので、合計3件が上限です。"
        }
      ]
    }
  },
  "99": {
    "explanation": "条件は static・public または global・1クラスに1メソッドです。入力引数は型の制約を満たすリストを最大1つ、戻り値は必要なときだけ定義します。",
    "detail": "顧客 ID と処理種別の2つを渡したい場合、引数を2つにせず、両項目に @InvocableVariable を付けたリクエスト型を作り、List<Request> で1引数にまとめます。",
    "takeaway": "入力項目の数と、Apex メソッドの引数の数は別。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-invocablemethod.html",
    "lesson": {
      "why": "条件は static・public または global・1クラスに1メソッドです。入力引数は型の制約を満たすリストを最大1つ、戻り値は必要なときだけ定義します。",
      "example": "顧客 ID と処理種別の2つを渡したい場合、引数を2つにせず、両項目に @InvocableVariable を付けたリクエスト型を作り、List<Request> で1引数にまとめます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-invocablemethod.html"
        }
      ],
      "options": [
        {
          "reason": "Flow はインスタンスを作らず静的メソッドを呼びます。"
        },
        {
          "reason": "公開範囲に合わせて public または global を指定します。"
        },
        {
          "reason": "引数は最大1つです。複数の入力項目は1つの型にまとめられます。"
        },
        {
          "reason": "出力が不要なアクションは void でも定義できます。"
        },
        {
          "reason": "同一クラスに複数の @InvocableMethod は置けません。"
        }
      ]
    }
  },
  "120": {
    "explanation": "問題は3行目の SOQL をリードごとに実行する設計です。トリガーの一度の呼び出しに多数のリードが渡るため、郵便番号があるリードごとにクエリを消費します。",
    "detail": "他でクエリを使わない同期トランザクションなら、同じ範囲の101件に郵便番号があると、そのクエリだけで100回を超えます。先に郵便番号を Set に集め、一括照会して郵便番号→地区の Map を作ります。同じ郵便番号に複数の地区があり得るなら選択ルールも必要です。",
    "takeaway": "データローダーの総件数ではなく、同じトランザクションで実行される SOQL の累計が上限を決める。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html",
    "lesson": {
      "why": "問題は3行目の SOQL をリードごとに実行する設計です。トリガーの一度の呼び出しに多数のリードが渡るため、郵便番号があるリードごとにクエリを消費します。",
      "example": "他でクエリを使わない同期トランザクションなら、同じ範囲の101件に郵便番号があると、そのクエリだけで100回を超えます。先に郵便番号を Set に集め、一括照会して郵便番号→地区の Map を作ります。同じ郵便番号に複数の地区があり得るなら選択ルールも必要です。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html"
        }
      ],
      "options": [
        {
          "reason": "条件を満たすリードを処理するたびに1回クエリします。"
        },
        {
          "reason": "Trigger.new は before insert でも利用できます。"
        },
        {
          "reason": "null はこの条件で除外されます。郵便番号を比較しただけでは NullPointerException になりません。"
        },
        {
          "reason": "before insert では Trigger.new の項目に代入でき、明示的な update は不要です。"
        }
      ]
    }
  },
  "125": {
    "explanation": "後続の商談 insert で DmlException が未捕捉なら、同じトランザクションで先に成功した取引先・取引先責任者もロールバックされます。この処理が新たにコミットするのは0件です。",
    "detail": "100件の取引先を Database.insert(list, false) で先に格納しても、それは当該 DML が行単位の失敗を許す指定です。トランザクションを途中で確定したことにはなりません。通常の DmlException を捕捉して処理を正常終了する設計では結果が異なります。",
    "takeaway": "allOrNone=false はその DML の部分成功、コミットはトランザクションの終了時。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html",
    "lesson": {
      "why": "後続の商談 insert で DmlException が未捕捉なら、同じトランザクションで先に成功した取引先・取引先責任者もロールバックされます。この処理が新たにコミットするのは0件です。",
      "example": "100件の取引先を Database.insert(list, false) で先に格納しても、それは当該 DML が行単位の失敗を許す指定です。トランザクションを途中で確定したことにはなりません。通常の DmlException を捕捉して処理を正常終了する設計では結果が異なります。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html"
        }
      ],
      "options": [
        {
          "reason": "取引先責任者だけが独立してコミットされる境界はありません。"
        },
        {
          "reason": "成功した先行 DML が、後続の未捕捉例外を越えて残るという前提が誤りです。"
        },
        {
          "reason": "後続例外でトランザクション全体が失敗するため、新規コミットは0件です。"
        },
        {
          "reason": "部分成功の設定は、後続の未捕捉例外によるロールバックを防ぎません。"
        }
      ]
    }
  },
  "130": {
    "explanation": "取引先ごとに SOQL を1回実行するため、同一トランザクション内の発行回数が増えます。Contact の ID 件数や Contact を処理する内側の反復回数とは別です。",
    "detail": "事前にクエリを2回使っていれば、残り98回です。98件の取引先なら合計100回、99件なら101回です。Trigger.newMap.keySet() で取引先 ID を集め、Contact を IN でまとめて検索すればこのパターンを解消できます。",
    "takeaway": "「ランダム」な失敗に見えたら、取引先の件数と他処理が使った SOQL 回数を先に確認。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html",
    "lesson": {
      "why": "取引先ごとに SOQL を1回実行するため、同一トランザクション内の発行回数が増えます。Contact の ID 件数や Contact を処理する内側の反復回数とは別です。",
      "example": "事前にクエリを2回使っていれば、残り98回です。98件の取引先なら合計100回、99件なら101回です。Trigger.newMap.keySet() で取引先 ID を集め、Contact を IN でまとめて検索すればこのパターンを解消できます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html"
        }
      ],
      "options": [
        {
          "reason": "Contact が0件なら更新対象が空です。通常の空リスト update をこの失敗の原因とみなすのは不適切です。"
        },
        {
          "reason": "null の項目に Date.today() を代入すること自体は失敗原因ではありません。"
        },
        {
          "reason": "関係するのは取引先ごとの SOQL です。通常の同期枠では200件に達する前に失敗し得ます。"
        },
        {
          "reason": "外側のループで取引先ごとにクエリが実行される構造が原因です。"
        }
      ]
    }
  },
  "136": {
    "explanation": "@future(callout=true) で、保存するトリガーとは別の非同期トランザクションから外部 API を呼び出します。現在の設計なら、ジョブ ID を得られる Queueable に Database.AllowsCallouts を実装する方法もあります。",
    "detail": "更新前は未完了、更新後は完了になったレコードだけを集め、ID をまとめて非同期ジョブへ渡します。関係ない項目の更新では再送しないようにし、外部で重複付与を防ぐためのキーも決めます。",
    "takeaway": "トリガーの保存処理と外部システムへの呼び出しを同じトランザクションに押し込まない。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-invoking-future-methods.html",
    "lesson": {
      "why": "@future(callout=true) で、保存するトリガーとは別の非同期トランザクションから外部 API を呼び出します。現在の設計なら、ジョブ ID を得られる Queueable に Database.AllowsCallouts を実装する方法もあります。",
      "example": "更新前は未完了、更新後は完了になったレコードだけを集め、ID をまとめて非同期ジョブへ渡します。関係ない項目の更新では再送しないようにし、外部で重複付与を防ぐためのキーも決めます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-invoking-future-methods.html"
        }
      ],
      "options": [
        {
          "reason": "イベントを before insert に変更しても、完了時の更新という条件を満たさず、同期コールアウト問題も解決しません。"
        },
        {
          "reason": "呼び出される REST の入口を新設しても、トリガーから外部を呼ぶ実行タイミングは変わりません。"
        },
        {
          "reason": "例外を捕まえるだけでは、ポイントを付与するコールアウトは成功しません。"
        },
        {
          "reason": "コールアウトを許可した非同期メソッドで、元の保存処理から分離できます。"
        }
      ]
    }
  },
  "143": {
    "explanation": "複数オブジェクトを1回で語句検索するには、IN NAME FIELDS と RETURNING を組み合わせた SOSL を使います。IN NAME FIELDS は標準オブジェクトに応じて検索範囲が拡張され、Lead の Company と Contact の AccountName も含みます。会社名完全一致までは保証しません。",
    "detail": "検索語が人名に偶然含まれる Lead も候補になり得ます。会社名の厳密な一致が必要なら、Lead.Company、Account.Name、Contact.Account.Name を別々に条件指定するなど、オブジェクトごとの差を考慮します。",
    "takeaway": "IN NAME FIELDS は検索対象のグループで、RETURNING の Name は返却項目。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-sosl-in.html",
    "lesson": {
      "why": "複数オブジェクトを1回で語句検索するには、IN NAME FIELDS と RETURNING を組み合わせた SOSL を使います。IN NAME FIELDS は標準オブジェクトに応じて検索範囲が拡張され、Lead の Company と Contact の AccountName も含みます。会社名完全一致までは保証しません。",
      "example": "検索語が人名に偶然含まれる Lead も候補になり得ます。会社名の厳密な一致が必要なら、Lead.Company、Account.Name、Contact.Account.Name を別々に条件指定するなど、オブジェクトごとの差を考慮します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-sosl-in.html"
        }
      ],
      "options": [
        {
          "reason": "SOQL は独立した Lead、Account、Contact をカンマで列挙する FROM を使いません。"
        },
        {
          "reason": "複数オブジェクトを検索対象にし、Id と Name を返せる SOSL の形です。"
        },
        {
          "reason": "CompanyName FIELDS という検索グループはありません。"
        },
        {
          "reason": "SOSL のオブジェクト別返却式を SOQL の SELECT や FROM に並べる書き方ではありません。"
        }
      ]
    }
  },
  "169": {
    "explanation": "公式のトランザクション単位の表では、一般的な非同期 Apex で増えるのはヒープ、Apex CPU 時間、SOQL 発行数です。取得行数やDML文回数が一律に増えるわけではありません。",
    "detail": "通常の同期→非同期の目安は、ヒープ6→12 MB、CPU時間10,000→60,000 ms、SOQL発行100→200。通常クエリの合計取得行数は50,000のままです。Scheduled Apex は同期制限が適用されることや、Batch start の QueryLocator には別枠があることも区別します。",
    "takeaway": "どの非同期方式・どの資源の上限かを先に確認する。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html",
    "lesson": {
      "why": "公式のトランザクション単位の表では、一般的な非同期 Apex で増えるのはヒープ、Apex CPU 時間、SOQL 発行数です。取得行数やDML文回数が一律に増えるわけではありません。",
      "example": "通常の同期→非同期の目安は、ヒープ6→12 MB、CPU時間10,000→60,000 ms、SOQL発行100→200。通常クエリの合計取得行数は50,000のままです。Scheduled Apex は同期制限が適用されることや、Batch start の QueryLocator には別枠があることも区別します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html"
        }
      ],
      "options": [
        {
          "reason": "通常の非同期トランザクションではヒープ上限が増えます。"
        },
        {
          "reason": "通常の非同期トランザクションでは Apex CPU 時間の上限が増えます。"
        },
        {
          "reason": "Apex の実行時間全般を意味する説明であり、上限表の CPU 時間という個別項目とは別です。"
        },
        {
          "reason": "通常のSOQL取得行数上限は同期と非同期で同じです。Batch start の QueryLocator の特例は別です。"
        },
        {
          "reason": "通常の非同期 Apex では SOQL の発行回数が200に増えます。"
        }
      ]
    }
  },
  "170": {
    "explanation": "他の自動化がなく各 insert が通常どおり進むと仮定しても、最初に1回、ループ1周で2回 DML を消費します。同期上限150回を超える151回目は catch できず、新規挿入もすべてロールバックされます。",
    "detail": "74周完了時点で 1+74×2=149回。次の周の try 内で150回、直後の外側の insert で151回に達します。つかめる通常の DML 例外とは違い、ガバナ上限超過は catch を広げても防げません。",
    "takeaway": "ガバナ制限はトランザクションで累計され、try/catch は制限の再割り当てにならない。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html",
    "lesson": {
      "why": "他の自動化がなく各 insert が通常どおり進むと仮定しても、最初に1回、ループ1周で2回 DML を消費します。同期上限150回を超える151回目は catch できず、新規挿入もすべてロールバックされます。",
      "example": "74周完了時点で 1+74×2=149回。次の周の try 内で150回、直後の外側の insert で151回に達します。つかめる通常の DML 例外とは違い、ガバナ上限超過は catch を広げても防げません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html"
        }
      ]
    }
  },
  "171": {
    "explanation": "設問が列挙した区間は、before トリガー → システム検証の多くと入力規則 → 重複ルール → コミット前の保存 → after トリガーです。番号では 2→1→5→4→3 です。",
    "detail": "before トリガーが入力値を書き換えた場合も、その後の入力規則は書き換え後の値をチェックできます。重複ルールが保存をブロックすれば、保存と after トリガーには進みません。",
    "takeaway": "after はレコード保存後だが、トランザクションのコミット完了後ではない。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html",
    "lesson": {
      "why": "設問が列挙した区間は、before トリガー → システム検証の多くと入力規則 → 重複ルール → コミット前の保存 → after トリガーです。番号では 2→1→5→4→3 です。",
      "example": "before トリガーが入力値を書き換えた場合も、その後の入力規則は書き換え後の値をチェックできます。重複ルールが保存をブロックすれば、保存と after トリガーには進みません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html"
        }
      ]
    }
  },
  "177": {
    "explanation": "ほかの DML がない前提で、delete acc と Database.emptyRecycleBin(acc) がそれぞれ1回、合計2回です。getDMLStatements() は消費回数、getLimitDMLStatements() は同期上限150を返します。",
    "detail": "10件を一括削除しても delete 文は1回です。10件という値は処理したレコード数であって、構文が実行された回数ではありません。実組織で削除時の自動化がさらに DML を発行すれば、消費回数は上積みされます。",
    "takeaway": "2と150は順に「使用済み」「上限」。レコード数は DML 文数と別。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html",
    "lesson": {
      "why": "ほかの DML がない前提で、delete acc と Database.emptyRecycleBin(acc) がそれぞれ1回、合計2回です。getDMLStatements() は消費回数、getLimitDMLStatements() は同期上限150を返します。",
      "example": "10件を一括削除しても delete 文は1回です。10件という値は処理したレコード数であって、構文が実行された回数ではありません。実組織で削除時の自動化がさらに DML を発行すれば、消費回数は上積みされます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html"
        }
      ]
    }
  },
  "210": {
    "explanation": "影響し得るのは保存後のレコードトリガーフローと積み上げ集計です。どちらも別の（または同じ）対象レコードの保存手順に入り直す条件を作り得ます。",
    "detail": "保存後フローに更新要素がなければ、起動しただけでトリガーが増えるわけではありません。子明細の変更で親の積み上げ値が変わると、親側の保存手順が走り、親のトリガーが実行され得ます。",
    "takeaway": "「処理が動いた」ではなく、「どのレコードが改めて保存されたか」を追う。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html",
    "lesson": {
      "why": "影響し得るのは保存後のレコードトリガーフローと積み上げ集計です。どちらも別の（または同じ）対象レコードの保存手順に入り直す条件を作り得ます。",
      "example": "保存後フローに更新要素がなければ、起動しただけでトリガーが増えるわけではありません。子明細の変更で親の積み上げ値が変わると、親側の保存手順が走り、親のトリガーが実行され得ます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html"
        }
      ],
      "options": [
        {
          "reason": "保存後フローがレコードを書き換えれば、書き換え先の保存処理に再び入ります。"
        },
        {
          "reason": "メールの送信自体はレコードの再保存ではありません。"
        },
        {
          "reason": "積み上げ値の変更に伴い、親やさらに上位のレコードで保存手順が起こり得ます。"
        },
        {
          "reason": "条件ベースの共有再計算は、当該オブジェクトへの DML による再保存とは別の処理です。"
        }
      ]
    }
  },
  "211": {
    "explanation": "ブラウザの画面で保存するという前提なら、依存選択リストの JavaScript 検証が最初です。一方、API や Apex からの保存にブラウザ検証はなく、サーバー手順は元レコードの読み込みまたは初期化から始まります。",
    "detail": "画面保存: ブラウザ検証 → サーバーへ送信 → 元レコードの読み込み → 新しい値で上書き → 保存元に応じたシステム検証。『最初』がクライアントを含むかで答えが変わります。",
    "takeaway": "選択リストのブラウザ検証と Salesforce サーバーの保存順序を分ける。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html",
    "lesson": {
      "why": "ブラウザの画面で保存するという前提なら、依存選択リストの JavaScript 検証が最初です。一方、API や Apex からの保存にブラウザ検証はなく、サーバー手順は元レコードの読み込みまたは初期化から始まります。",
      "example": "画面保存: ブラウザ検証 → サーバーへ送信 → 元レコードの読み込み → 新しい値で上書き → 保存元に応じたシステム検証。『最初』がクライアントを含むかで答えが変わります。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html"
        }
      ],
      "options": [
        {
          "reason": "サーバー上の最初の段階としてはこれです。ブラウザ保存を含めると前に検証があります。"
        },
        {
          "reason": "システム検証はサーバーで元の状態を準備し、新しい値を読み込むより後です。"
        },
        {
          "reason": "元のレコードを読み込んだ後の段階です。"
        },
        {
          "reason": "依存選択リストのある画面から保存する前提なら、サーバー処理の前に起こります。"
        }
      ]
    }
  },
  "252": {
    "explanation": "DML をループの外に出すことと、既存商談の SOQL を外に出すことの両方が必要です。選択肢は規模による失敗の解消を聞いていますが、実装時は原文にある閾値や商談作成コードの不一致も解消します。",
    "detail": "該当の取引先を集め、商談がある取引先を1回で取得し、未作成分を一括 insert します。原文の要件は1,000ドル超なのにコードは1,000,000超です。また実際に関連付けるには Opportunity.AccountId に取引先 ID を渡します。",
    "takeaway": "クエリと書き込みを両方一括化する。業務条件とデータの関連付けは別途照合する。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html",
    "lesson": {
      "why": "DML をループの外に出すことと、既存商談の SOQL を外に出すことの両方が必要です。選択肢は規模による失敗の解消を聞いていますが、実装時は原文にある閾値や商談作成コードの不一致も解消します。",
      "example": "該当の取引先を集め、商談がある取引先を1回で取得し、未作成分を一括 insert します。原文の要件は1,000ドル超なのにコードは1,000,000超です。また実際に関連付けるには Opportunity.AccountId に取引先 ID を渡します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html"
        }
      ],
      "options": [
        {
          "reason": "商談をリストに貯めて一括保存すれば、該当取引先1件ごとの DML 発行を避けられます。"
        },
        {
          "reason": "必須値の確認は必要でも、件数に比例して増える SOQL と DML の問題は残ります。"
        },
        {
          "reason": "静的 SOQL を動的 SOQL にしても、ループ中に発行する限りクエリ回数は減りません。"
        },
        {
          "reason": "取引先 ID をまとめ、既存商談を一度だけ取得する設計に変えます。"
        }
      ]
    }
  },
  "265": {
    "explanation": "この匿名ブロックでは DML 文が1回でも、渡す Case が10,000件を超えれば DML 行数のガバナ制限で失敗します。原文は「1万件以上」なので、ちょうど10,000件なら行数だけを理由には失敗しません。",
    "detail": "すでにほかでDML行を使っていないなら、10,000件は上限内、10,001件は上限超過です。allOrNone=false は行固有の保存エラーに効く設定であり、上限を増やしたり LimitException を捕捉可能にしたりしません。",
    "takeaway": "『1万件を超える』と『1万件以上』を区別。大量更新は別トランザクションに分割する。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html",
    "lesson": {
      "why": "この匿名ブロックでは DML 文が1回でも、渡す Case が10,000件を超えれば DML 行数のガバナ制限で失敗します。原文は「1万件以上」なので、ちょうど10,000件なら行数だけを理由には失敗しません。",
      "example": "すでにほかでDML行を使っていないなら、10,000件は上限内、10,001件は上限超過です。allOrNone=false は行固有の保存エラーに効く設定であり、上限を増やしたり LimitException を捕捉可能にしたりしません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html"
        }
      ],
      "options": [
        {
          "reason": "通常の DmlException は捕捉できますが、DML 行数の制限超過は別です。"
        },
        {
          "reason": "10,001件以上をこの1回の DML に渡した場合はこの説明です。10,000件ちょうどには当てはまりません。"
        },
        {
          "reason": "ガバナ上限超過は Exception を捕捉しても処理を継続できません。"
        },
        {
          "reason": "部分成功を指定しても上限はそのままです。上限内なら個々の成功・失敗は別途 SaveResult を確認します。"
        }
      ]
    }
  },
  "282": {
    "explanation": "qryName を宣言して動的 SOQL で値をバインドする2案が出題意図です。入力を直接バインドする形を優先し、バインド値に escapeSingleQuotes を追加する必要はありません。クエリだけが示される案も qryName が有効なスコープで宣言済みなら同じ防御になりますが、原文の抜粋だけでは宣言がありません。",
    "detail": "Database.query から参照できるスコープで qryName を宣言するか、Database.queryWithBinds で変数名と入力値を Map として明示します。引用符を含む名前の検索結果が意図どおりかも確認します。",
    "takeaway": "バインドを使えば入力は値として扱われる。二重にエスケープして検索条件を変えない。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/secure-serverside-development/mitigate-soql-injection",
    "lesson": {
      "why": "qryName を宣言して動的 SOQL で値をバインドする2案が出題意図です。入力を直接バインドする形を優先し、バインド値に escapeSingleQuotes を追加する必要はありません。クエリだけが示される案も qryName が有効なスコープで宣言済みなら同じ防御になりますが、原文の抜粋だけでは宣言がありません。",
      "example": "Database.query から参照できるスコープで qryName を宣言するか、Database.queryWithBinds で変数名と入力値を Map として明示します。引用符を含む名前の検索結果が意図どおりかも確認します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://trailhead.salesforce.com/content/learn/modules/secure-serverside-development/mitigate-soql-injection"
        }
      ],
      "options": [
        {
          "reason": "構造は値バインドで安全にできますが、原文には qryName の宣言がありません。外側に宣言がある前提なら評価が変わります。"
        },
        {
          "reason": "入力を検索パターンの値として定義し、SOQL 構造と分けています。"
        },
        {
          "reason": "同様にバインドです。ただし escapeSingleQuotes は不要で、入力によっては検索の意味を変えます。"
        },
        {
          "reason": "提示の enforceSecurityChecks は標準 String メソッドではありません。"
        }
      ]
    }
  },
  "307": {
    "explanation": "Apex の merge に対応するのは同一種類の Lead、Contact、Case、Account です。主として残す1件と最大2件の重複を、1回で統合します。",
    "detail": "Lead 3件を統合すると主レコードの ID が残り、ほかは削除され、関連レコードは移行対象に応じて主へ付け替わります。重複側の項目値は自動採用されないため、残したい値は主にセットします。",
    "takeaway": "merge は重複側の値を自動採用せず、同一種類を合計3件まで統合する。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html",
    "lesson": {
      "why": "Apex の merge に対応するのは同一種類の Lead、Contact、Case、Account です。主として残す1件と最大2件の重複を、1回で統合します。",
      "example": "Lead 3件を統合すると主レコードの ID が残り、ほかは削除され、関連レコードは移行対象に応じて主へ付け替わります。重複側の項目値は自動採用されないため、残したい値は主にセットします。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html"
        }
      ],
      "options": [
        {
          "reason": "主レコードの値が、重複レコードの値で自動的に上書きされるわけではありません。"
        },
        {
          "reason": "Apex merge に対応する標準オブジェクトの組み合わせです。"
        },
        {
          "reason": "外部 ID を照合キーに使う代表操作は upsert です。merge は主と重複の sObject または ID を指定します。"
        },
        {
          "reason": "主1件＋重複最大2件なので、合計3件が上限です。"
        }
      ]
    }
  },
  "111": {
    "explanation": "XXX は InsuranceRates.smokerCharge です。static 項目はインスタンスの rates に属さないので、クラス名で参照します。final は 0.01 からの再代入を防ぐ指定で、参照の書き方は変えません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-static.html",
    "lesson": {
      "primer": "見るべき修飾子は static です。原文の new InsuranceRates() はこの値を読むだけなら不要です。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-static.html"
        }
      ]
    }
  },
  "113": {
    "explanation": "開発者コンソール等の Execute Anonymous では、ログイン中のユーザーの権限でコードを実行します。正常終了すれば成功した DML はコミットされます。未捕捉例外で実行全体が失敗した場合や明示的なロールバックは別です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-anonymous-block.html",
    "lesson": {
      "primer": "匿名という名前は保存済み Apex クラスを作らないことを指し、権限を無視することやテスト専用であることを意味しません。System.runAs はテスト用です。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-anonymous-block.html"
        }
      ]
    }
  },
  "114": {
    "explanation": "同じトランザクション内で共有する固定の試行上限は、Apex クラスの static final 変数にします。static が共有範囲、final が再代入禁止を決めます。トリガー本体に置いた static は複数のトリガーコンテキストをまたいで保持されません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-static.html",
    "lesson": {
      "primer": "トリガーが保存中に2回起動してもクラスの同じ上限を参照できます。一方、この上限自体を加算するカウンターにする要件なら final は不適切です。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-static.html"
        }
      ]
    }
  },
  "115": {
    "explanation": "Apex REST の入口には global クラスに @RestResource(urlMapping='...') を付けます。HTTP GET などを実際に処理する static メソッドの @HttpGet は別物です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-rest-resource.html",
    "lesson": {
      "primer": "URL でクラスを特定し、HTTP メソッドで実行する処理を特定します。SOAP の webservice キーワードや Lightning 用の @AuraEnabled と混同しないようにします。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-rest-resource.html"
        }
      ]
    }
  },
  "117": {
    "explanation": "条件に一致した時点で for を止めて直後に進むのは break です。continue は次のレコードを確認し、return はループの下にある処理も実行せずメソッドから戻ります。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html",
    "lesson": {
      "primer": "目的は検索の完了でありメソッド終了ではありません。見つかった連絡先を後続で使うなら、ループの外で宣言した変数へ代入してから break します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html"
        }
      ]
    }
  },
  "118": {
    "explanation": "単一の Account に直接代入するクエリは結果が厳密に1件のときだけ成功します。結果が複数なら QueryException になり、先頭の1件が自動選択されることはありません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select.html",
    "lesson": {
      "primer": "0件か重複かを区別したいなら List<Account> で取得し件数を確認します。LIMIT 1 は0件を防げず、ORDER BY がなければ選ぶ1件の業務的な優先順位も定まりません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select.html"
        }
      ]
    }
  },
  "124": {
    "explanation": "一意なキーから値を引くのは Map です。キーの重複はできませんが、異なるキーに同じ値を持たせることはできます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps.html",
    "lesson": {
      "primer": "Set が一意にするのは要素そのもの、Map が一意にするのはキーです。一つの担当者 ID に複数商談を対応させるなら値の型を List<Opportunity> にします。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps.html"
        }
      ]
    }
  },
  "134": {
    "explanation": "Contact と User を1回の SOSL で検索し、IN EMAIL FIELDS で探索する項目の種類を指定します。RETURNING は表示・処理に必要な項目の指定です。メールの完全一致が必須なら、各 RETURNING 内の WHERE でも Email を絞ります。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-sosl-in.html",
    "lesson": {
      "primer": "検索範囲と返却する列は別です。メールで検索しながら、結果には ID と名前を表示できます。検索インデックスの反映待ちと正確な項目値の照合が重要なら個別 SOQL も候補です。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-sosl-in.html"
        }
      ]
    }
  },
  "138": {
    "explanation": "before insert には新規レコードの旧バージョンがないので Trigger.old は null です。空リストではありません。今回の入力を参照するのは Trigger.new です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-context-variables.html",
    "lesson": {
      "primer": "更新では Trigger.old と Trigger.new を比べられます。挿入では比較する旧レコードがなく、Trigger.newMap も before insert にはありません。イベントから使える変数を決めます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-context-variables.html"
        }
      ]
    }
  },
  "142": {
    "explanation": "CreditCardPayment は extends Payment で親クラスを継承し、public override void makePayment(Decimal amount) で同じメソッドを上書きします。インターフェースでない Payment に implements は使いません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-understanding.html",
    "lesson": {
      "primer": "親の参照型で扱っても、実体が CreditCardPayment なら上書きした実装が呼ばれます。引数型の変更で別メソッドを追加する処理は override ではありません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-understanding.html"
        }
      ]
    }
  },
  "144": {
    "explanation": "CheckPaymentProcessor は implements PaymentProcessor とし、public void pay(Decimal amount) のメソッド本体を実装します。親クラスを書き換える override ではなく、インターフェースの契約を満たす実装です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-interfaces.html",
    "lesson": {
      "primer": "呼び出し側は PaymentProcessor 型で受け、具体的な小切手処理を知らずに pay を呼べます。契約の戻り値や引数型を変えると要求を満たしません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-interfaces.html"
        }
      ]
    }
  },
  "149": {
    "explanation": "添字付き for は i = 0 から i < AccountList.size() までのループ、拡張 for は for (Account a : AccountList) です。添字を使う場合に i <= size() とすると最後に範囲外へアクセスします。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/langcon-apex-collections-lists.html",
    "lesson": {
      "primer": "3件なら有効な添字は 0、1、2 です。添字が不要なら各 a をそのまま扱える拡張 for にすると、上限条件を自分で書く必要がありません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/langcon-apex-collections-lists.html"
        }
      ]
    }
  },
  "150": {
    "explanation": "取引先を Map<Id, Account> にし、取引先責任者を1回だけ走査して AccountId で該当の取引先を引きます。入れ子をなくす改善であり、この例では最初から SOQL はループ外なので、主因は検索回数でなく Apex の比較回数です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps.html",
    "lesson": {
      "primer": "100件×1,000件の比較を、Map 作成時の100件と各 Contact の1,000回の参照に変えます。要件上親が必要なら、AccountId が null や Map の対象外の場合も分岐します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-maps.html"
        }
      ]
    }
  },
  "155": {
    "explanation": "初期値を代入していない Boolean は null です。isOK == false、isOK == true、isOK != null はいずれも false になり、theString が 'Hello' でも最後の else に進んで x は4です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html",
    "lesson": {
      "primer": "&& は左側が false ならその分岐を成立させません。今回のコードは Boolean を直接 if に渡しているのではなく、null を含む値を比較しています。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html"
        }
      ]
    }
  },
  "160": {
    "explanation": "インスタンス化できないクラスは abstract、既定実装があり子クラスから上書き可能なメソッドは virtual です。メソッドを abstract にすると実装本体を置けず、設問の既定動作という条件を満たしません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-understanding.html",
    "lesson": {
      "primer": "親クラス自体は new できなくても、具体的な子クラスは生成できます。子は既定の calculate を受け継ぐか、override して差し替えます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-understanding.html"
        }
      ]
    }
  },
  "165": {
    "explanation": "商談を作成する前に［レコードを作成］を追加して Contact を登録し、生成された ID を商談作成要素に渡します。設問が商談の参照項目を想定する場合の流れです。標準の商談取引先責任者の役割として関連付けるなら、別レコードの OpportunityContactRole を作ります。",
    "link": "https://help.salesforce.com/s/articleView?id=flow_ref_elements_data_create.htm&language=en_US",
    "lesson": {
      "primer": "検索して既存の連絡先を探すのではなく、作成結果から ID を受け取る設計です。標準の役割で関連付ける場合は、先に両方を作成して ContactId と OpportunityId がそろってから関連レコードを作成します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://help.salesforce.com/s/articleView?id=flow_ref_elements_data_create.htm&language=en_US"
        },
        {
          "label": "商談取引先責任者の役割のオブジェクト仕様",
          "href": "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitycontactrole.html"
        }
      ]
    }
  },
  "167": {
    "explanation": "Batch Apex の execute はレコード範囲ごとに別トランザクションであり、範囲ごとにトランザクション単位の制限がリセットされます。非同期枠が適用されますが、DML のように同期と値が同じ制限もあり、超過しないわけではありません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.html",
    "lesson": {
      "primer": "1,000件を200件ずつ処理すると5回に分かれます。1回の execute 内で各レコードを for で回すたびに枠が戻るわけではありません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.html"
        }
      ]
    }
  },
  "172": {
    "explanation": "コレクション全体を件数取得なしで処理するのは拡張 for 文です。たとえば for (Account a : accounts) はリスト自身を反復し、空なら本体に入りません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html",
    "lesson": {
      "primer": "for (Integer i=0; i<accounts.size(); i++) は添字付きで明示的な終了位置が必要です。要素の並びや位置を使わない場合は拡張 for で十分です。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html"
        }
      ]
    }
  },
  "176": {
    "explanation": "Database.insert(propertiesToCreate, false) で物件を一括登録し、行単位のエラーを部分成功で扱います。戻り値の SaveResult を入力リストと同じ添字で照合します。後続例外でトランザクション全体が失敗するケースは別です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html",
    "lesson": {
      "primer": "3件目だけ失敗した場合、3件目の SaveResult から原因を読みます。正常分は繰り返し登録せず、失敗した行だけを修正します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html"
        }
      ]
    }
  },
  "180": {
    "explanation": "SOQL の検索結果が0件のとき、単一の Contact へ直接代入しようとすると QueryException が発生します。con に null を入れて正常終了する動作ではありません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select.html",
    "lesson": {
      "primer": "姓 Smith が0人のケースを画面で正常に案内したいなら List<Contact> で受け、isEmpty() を先に確認します。複数人でも一覧のまま扱えます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select.html"
        }
      ]
    }
  },
  "188": {
    "explanation": "通貨項目を Apex で読む型は Decimal です。Double の二進浮動小数点ではなく、金額の十進精度を扱うための型です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html",
    "lesson": {
      "primer": "Opportunity.Amount の例では Decimal amount = opp.Amount と読みます。通貨コードの異なる金額を同じ単位に換算する処理と、金額のデータ型は別の論点です。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html"
        }
      ]
    }
  },
  "200": {
    "explanation": "SalesTax は static なので、式には PaymentTax.SalesTax を使用します。原文の PayTax は new したインスタンスであり、静的項目の修飾に必要ありません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-static.html",
    "lesson": {
      "primer": "税抜額を掛ける式に入るのは共通税率 0.0875 です。ProductCost が100なら税相当額は8.75になります。税率の決定や端数処理は別の要件です。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-static.html"
        }
      ]
    }
  },
  "202": {
    "explanation": "before insert では Trigger.new のリストから挿入対象にアクセスします。新規 ID が未確定なので Trigger.newMap は使えず、まだ旧状態がないので Trigger.old も使えません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-context-variables.html",
    "lesson": {
      "primer": "入力されたリードの区分を before insert で補うなら、for (Lead l : Trigger.new) で取得して項目へ直接代入します。同じ新規レコードに insert を再実行する必要はありません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-context-variables.html"
        }
      ]
    }
  },
  "206": {
    "explanation": "Database.insert(tasksToInsert, false) でタスクを一括登録し、行単位のエラーを部分成功で扱います。戻り値の SaveResult を入力リストと同じ添字で照合します。後続例外でトランザクション全体が失敗するケースは別です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html",
    "lesson": {
      "primer": "3件目だけ失敗した場合、3件目の SaveResult から原因を読みます。リードIDと関連タスクを追跡して、失敗分だけを再処理できるようにします。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html"
        }
      ]
    }
  },
  "207": {
    "explanation": "引数なしの throw new ParityException() と、メッセージを渡す throw new ParityException('...') のどちらも可能です。throw に渡すのはクラス名ではなく例外インスタンスです。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-custom.html",
    "lesson": {
      "primer": "カスタム例外は Exception のコンストラクタを継承します。例外型で分岐したいだけなら引数なし、入力条件の説明も必要ならメッセージ付きにできます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-custom.html"
        }
      ]
    }
  },
  "214": {
    "explanation": "複数の検索可能なテキスト項目に同じ語が現れ得る場合は、検索インデックスを使う SOSL が向きます。SOSL が SOQL より常に高速、多数を返せる、あるいは任意の項目を検索できるという意味ではありません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-best-practices-soql-and-sosl.html",
    "lesson": {
      "why": "複数の検索可能なテキスト項目に同じ語が現れ得る場合は、検索インデックスを使う SOSL が向きます。SOSL が SOQL より常に高速、多数を返せる、あるいは任意の項目を検索できるという意味ではありません。",
      "primer": "名前・説明・コメントの横断検索と、業種や顧客番号の完全一致は別の要件です。前者もカスタムコメント項目の型や検索への対応、検索の反映タイミングまで確認して選びます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-best-practices-soql-and-sosl.html"
        }
      ]
    }
  },
  "217": {
    "explanation": "宣言型でビジネスロジックを作る方法は、条件に応じて処理を実行する Flow と、条件に違反した保存を拒否する入力規則です。Apex のようにコードを記述する方法は、この条件に合いません。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger.htm&language=en_US&type=5",
    "lesson": {
      "primer": "例として、商談が成約したら関連タスクを作成するのは Flow、失注理由なしの失注保存を禁止するのは入力規則です。何かを実行したい条件と、保存を止めたい条件を見分けます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger.htm&language=en_US&type=5"
        },
        {
          "label": "入力規則の考慮事項",
          "href": "https://help.salesforce.com/s/articleView?id=fields_validation_considerations.htm&language=en_US&type=0"
        }
      ]
    }
  },
  "218": {
    "explanation": "使用済みの Apex ガバナ資源を取得するのは System.Limits です。getDMLStatements() は消費済みの文数、getLimitDMLStatements() は文数の上限を返します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-limits.html",
    "lesson": {
      "primer": "たとえば前者が14、後者が150なら、表示時点の残りは136文です。getDMLRows() は行数なので、この引き算には混ぜません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-limits.html"
        }
      ]
    }
  },
  "224": {
    "explanation": "有限の州を列挙でき、表示が目的なら、応募の数式項目で連絡先の郵送先州と求人の複数選択値の一致を表示できます。INCLUDES の検索値には固定文字列が必要なので、州の変更を式が再評価する設計と、INCLUDES に動的な州を直接渡せるかは別です。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.customize_functions_includes.htm&language=en_US&type=5",
    "lesson": {
      "primer": "たとえば『郵送先が CA かつ求人に CA を含む』または『郵送先が NY かつ求人に NY を含む』と組み合わせます。州が頻繁に増える場合や結果を物理保存したい場合は、データモデルや自動化を再検討します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://help.salesforce.com/s/articleView?id=platform.customize_functions_includes.htm&language=en_US&type=5"
        }
      ]
    }
  },
  "229": {
    "explanation": "各取引先の LastModifiedDate を for で1件ずつ取り出し、内側の if/else でしきい値と比較します。90日以上前なら、ちょうど90日前も含めます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html",
    "lesson": {
      "primer": "Datetime 型を扱うため、「現在から90×24時間」と「90日前の日付」が同じ要件とは限りません。境界を先に決めて cutoff を一度計算し、変更レコードの DML はループ外で一括にします。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html"
        }
      ]
    }
  },
  "231": {
    "explanation": "Apex に組み込んだ SOQL では、通常のレコードを sObject 又はその List として受け取れます。単独の COUNT() は件数 Integer です。GROUP BY を付けるなど集計結果が行になるクエリでは AggregateResult のリストを使います。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select.html",
    "lesson": {
      "primer": "設問が聞いているのはクエリ全体の結果の受け取り方です。SELECT で取り出した特定の項目の値が数値型であることとは別です。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select.html"
        }
      ]
    }
  },
  "234": {
    "explanation": "同じトランザクションの複数のトリガーコンテキスト間で共有するには、Apex ヘルパークラスに static 変数を置きます。トリガー本体で宣言した変数とは寿命が異なります。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-static.html",
    "lesson": {
      "primer": "同一トランザクション中の before と after がヘルパークラスの値を参照できます。別のバッチチャンクや次回の画面操作には引き継がれません。変更を禁止する定数の要件がある場合に限り final も適します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-static.html"
        }
      ]
    }
  },
  "235": {
    "explanation": "連鎖削除では削除を直接起こしたレコードだけトリガーが評価され、連鎖で消えた子では評価されません。FeedItem への通常の更新は候補ですが、LikeCount の増加だけでは update トリガーは起動しません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-ignoring-operations.html",
    "lesson": {
      "primer": "この設問の「発火する可能性」は、連鎖の起点や通常更新を含む表現です。一括部門変更や選択リスト名称の変更を、通常のレコード DML と同じように扱わない点が鍵です。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-ignoring-operations.html"
        }
      ]
    }
  },
  "238": {
    "explanation": "画面フローと Flow から呼べる Apex メソッドを組み合わせます。@InvocableMethod(callout=true) の Apex アクションで ERP の REST に問い合わせ、その応答をフローの次の画面へ渡します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/apex-forcecom-flow-invocable-action-callout.html",
    "lesson": {
      "primer": "リアルタイムで照会して営業担当者に結果を見せるため、非同期の @future だけでは画面がその場で結果を受け取れません。ERP が見つけられない場合と照会自体が失敗した場合も画面を分けられます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/apex-forcecom-flow-invocable-action-callout.html"
        }
      ]
    }
  },
  "240": {
    "explanation": "別の名前空間から直接 Apex API を呼び出せるようにするには、BodyFat クラスと calculateBodyFat メソッドの両方を global にします。クラスだけ global でも、public に留めたメソッドはこの要件を満たしません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-java-diffs.html",
    "lesson": {
      "primer": "公開したシグネチャは呼び出し側との契約になります。公開する入口だけを global にし、内部補助メソッドは private など必要最小限の範囲に留めます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-java-diffs.html"
        }
      ]
    }
  },
  "241": {
    "explanation": "既定で before トリガーが作動するのは、Data Loader と Bulk API で通常の Account 挿入・更新を行う場合です。リード変換は組織で変換時の検証とトリガーが有効な場合に限られます。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-ignoring-operations.html",
    "lesson": {
      "primer": "『一括』というだけで同じ扱いにはなりません。Bulk API 取り込みは通常の保存ですが、選択リスト値の名称変更や標準の一括住所更新は非起動操作として区別されています。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-ignoring-operations.html"
        }
      ]
    }
  },
  "242": {
    "explanation": "実際に DML を発行している update theseAccounts を try に入れ、レコード保存失敗の DmlException を catch します。メソッド名が insertAccounts でも、実行する命令は update です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html",
    "lesson": {
      "primer": "入力規則などの通常の保存エラーを処理するケースです。ID のない新規レコードを update すれば失敗し、ガバナ制限の超過は通常の DmlException として回復できません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html"
        }
      ]
    }
  },
  "244": {
    "explanation": "入力が条件を満たすかを判定するのは if/else です。ただし条件分岐を書いただけでは保存が止まらないため、保存を拒否する要件なら該当の Trigger.new レコードに addError() を設定します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html",
    "lesson": {
      "primer": "for は複数件を順に取り出す制御、if/else はその1件が妥当かを分ける制御です。役割が違うため、バルク対応の検証では組み合わせます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html"
        }
      ]
    }
  },
  "251": {
    "explanation": "sObject 型を判定する Apex の switch では、when の1ブロックに型1つとその変数1つを割り当てます。when Account a と when Contact c を別ブロックにします。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/langcon-apex-switch.html",
    "lesson": {
      "primer": "when 1, 2 のような値の列挙と、when Account a のような型の判定は別構文です。型分岐の変数 a は Account として、その分岐の中で扱えます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/langcon-apex-switch.html"
        }
      ]
    }
  },
  "257": {
    "explanation": "before insert には新規レコードの旧バージョンがないので Trigger.old は null です。空リストではありません。今回の入力を参照するのは Trigger.new です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-context-variables.html",
    "lesson": {
      "primer": "更新では Trigger.old と Trigger.new を比べられます。挿入では比較する旧レコードがなく、Trigger.newMap も before insert にはありません。イベントから使える変数を決めます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-context-variables.html"
        }
      ]
    }
  },
  "259": {
    "explanation": "カスタム子の商談への関係は参照関係なので、標準の積み上げ集計項目は使えません。子の保存・削除を起点にするレコードトリガーフローで、親の合計を更新するのが選択肢の意図です。",
    "link": "https://help.salesforce.com/s/articleView?id=000384127&language=en_US&type=1",
    "lesson": {
      "primer": "工数を3から5に変えた場合、合計は+2。商談を変更した場合は旧・新の両方を再集計します。子が0件になった場合の0戻しや、大量の子の処理・同時更新もテストします。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://help.salesforce.com/s/articleView?id=000384127&language=en_US&type=1"
        }
      ]
    }
  },
  "262": {
    "explanation": "レコードトリガーフローと従来の承認プロセスのアクションから、Apex なしでアウトバウンドメッセージを送れます。承認プロセスの設定があるだけで、任意のレコード変更から自動送信されるという意味ではありません。",
    "link": "https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_outbound_message.htm&language=en_US&release=234&type=5",
    "lesson": {
      "primer": "レコード条件から送るなら Flow、申請・最終承認などの段階から送るなら承認アクションです。設問の送信メッセージを、メール通知や同期 REST コールアウトと混同しないようにします。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_outbound_message.htm&language=en_US&release=234&type=5"
        },
        {
          "label": "従来の承認プロセスの自動アクション",
          "href": "https://help.salesforce.com/s/articleView?id=platform.approvals_automated_actions.htm&language=en_US&type=5"
        }
      ]
    }
  },
  "275": {
    "explanation": "クラスは既定で継承不可、内部クラスの既定アクセスは private、内部クラスの入れ子は1階層までです。インターフェースの各メソッドは無条件で public ではなく、public または global のインターフェースに対応します。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-java-diffs.html",
    "lesson": {
      "primer": "「既定で final」は実質的に継承できないという意味です。virtual や abstract で継承を許す制御と、public/global で利用可能な範囲を決める制御は別です。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-java-diffs.html"
        }
      ]
    }
  },
  "278": {
    "explanation": "public の getter で prop の読み取りは可能でも、private set によりクラスの外からは値を代入できません。Integer の初期値を設定していなければ読み取った値は null です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-properties.html",
    "lesson": {
      "primer": "匿名実行で new myFooController().prop の値を読むことと、インスタンスの prop に 1 を代入することでは、アクセスするメソッドが異なります。with sharing はレコード共有の設定で、この可視性は変えません。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-properties.html"
        }
      ]
    }
  },
  "283": {
    "explanation": "初期化式に List 型と波括弧を書くだけではリストを生成できず、右辺に new が必要です。原文の曲がった引用符を単一引用符に正規化して読むと、問われている差は D の new 欠落です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/langcon-apex-collections-lists.html",
    "lesson": {
      "primer": "List<String> names = new List<String>{'A', 'B'}; のように、左辺は変数宣言、右辺は List インスタンス生成と要素の初期化をします。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/v68.0/langcon-apex-collections-lists.html"
        }
      ]
    }
  },
  "286": {
    "explanation": "既存の商談を更新する前に［レコードを作成］を追加して Contact を登録し、生成された ID を既存の商談更新要素に渡します。設問が商談の参照項目を想定する場合の流れです。標準の商談取引先責任者の役割として関連付けるなら、別レコードの OpportunityContactRole を作ります。",
    "link": "https://help.salesforce.com/s/articleView?id=flow_ref_elements_data_create.htm&language=en_US",
    "lesson": {
      "primer": "検索して既存の連絡先を探すのではなく、作成結果から ID を受け取る設計です。商談は既存なので更新先の Opportunity ID を使えます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://help.salesforce.com/s/articleView?id=flow_ref_elements_data_create.htm&language=en_US"
        },
        {
          "label": "商談取引先責任者の役割のオブジェクト仕様",
          "href": "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitycontactrole.html"
        }
      ]
    }
  },
  "288": {
    "explanation": "複数の検索可能なテキスト項目に同じ語が現れ得る場合は、検索インデックスを使う SOSL が向きます。SOSL が SOQL より常に高速、多数を返せる、あるいは任意の項目を検索できるという意味ではありません。",
    "link": "https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-best-practices-soql-and-sosl.html",
    "lesson": {
      "why": "複数の検索可能なテキスト項目に同じ語が現れ得る場合は、検索インデックスを使う SOSL が向きます。SOSL が SOQL より常に高速、多数を返せる、あるいは任意の項目を検索できるという意味ではありません。",
      "primer": "名前・説明・コメントの横断検索と、業種や顧客番号の完全一致は別の要件です。前者もカスタムコメント項目の型や検索への対応、検索の反映タイミングまで確認して選びます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-best-practices-soql-and-sosl.html"
        }
      ]
    }
  },
  "290": {
    "explanation": "Database.insert(records, false) で対象レコードを一括登録し、行単位のエラーを部分成功で扱います。戻り値の SaveResult を入力リストと同じ添字で照合します。後続例外でトランザクション全体が失敗するケースは別です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html",
    "lesson": {
      "primer": "3件目だけ失敗した場合、3件目の SaveResult から原因を読みます。正常分は繰り返し登録せず、失敗した行だけを修正します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-database.html"
        }
      ]
    }
  },
  "291": {
    "explanation": "同じトランザクションの複数のトリガーコンテキスト間で共有するには、Apex ヘルパークラスに static 変数を置きます。トリガー本体で宣言した変数とは寿命が異なります。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-static.html",
    "lesson": {
      "primer": "同一トランザクション中の before と after がヘルパークラスの値を参照できます。別のバッチチャンクや次回の画面操作には引き継がれません。変更を禁止する定数の要件がある場合に限り final も適します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-static.html"
        }
      ]
    }
  },
  "292": {
    "explanation": "別の名前空間から直接 Apex API を呼び出せるようにするには、BodyFat クラスと calculateBodyFat メソッドの両方を global にします。クラスだけ global でも、public に留めたメソッドはこの要件を満たしません。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-java-diffs.html",
    "lesson": {
      "primer": "公開したシグネチャは呼び出し側との契約になります。公開する入口だけを global にし、内部補助メソッドは private など必要最小限の範囲に留めます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-java-diffs.html"
        }
      ]
    }
  },
  "305": {
    "explanation": "選択肢では商談の入力規則です。商談フェーズが失注に変わり、理由が空で、例外利用者に当たらない場合に数式が true となって保存を拒否します。",
    "link": "https://help.salesforce.com/s/articleView?id=fields_validation_considerations.htm&language=en_US&type=0",
    "lesson": {
      "primer": "仕様が『失注に変更する時だけ』なら ISCHANGED(StageName) を含めます。理由項目が選択リストなら TEXT などで空判定し、例外をカスタム権限で管理する設計も選べます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://help.salesforce.com/s/articleView?id=fields_validation_considerations.htm&language=en_US&type=0"
        }
      ]
    }
  },
  "308": {
    "explanation": "今選ぶなら、保存後のレコードトリガーフローのスケジュール済みパスで『顧客待機中』に変わった時刻の6時間後を指定します。Process Builder の予約アクションは旧出題での2つ目の選択肢ですが、サポート終了済みで、新規には推奨しません。",
    "link": "https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_scheduled_path.htm&language=en_US&type=5",
    "lesson": {
      "primer": "待機中である別項目の更新で6時間の起点がずれないよう、状態への遷移を開始条件にします。時間になったときにまだ返信待ちかを再確認すれば、不要な督促を避けられます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_scheduled_path.htm&language=en_US&type=5"
        },
        {
          "label": "Process Builder サポート終了案内",
          "href": "https://help.salesforce.com/s/articleView?id=000389396&language=en_US&type=1"
        }
      ]
    }
  },
  "309": {
    "explanation": "商談を作成する前に［レコードを作成］を追加して Contact を登録し、生成された ID を商談作成要素に渡します。設問が商談の参照項目を想定する場合の流れです。標準の商談取引先責任者の役割として関連付けるなら、別レコードの OpportunityContactRole を作ります。",
    "link": "https://help.salesforce.com/s/articleView?id=flow_ref_elements_data_create.htm&language=en_US",
    "lesson": {
      "primer": "検索して既存の連絡先を探すのではなく、作成結果から ID を受け取る設計です。標準の役割で関連付ける場合は、先に両方を作成して ContactId と OpportunityId がそろってから関連レコードを作成します。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://help.salesforce.com/s/articleView?id=flow_ref_elements_data_create.htm&language=en_US"
        },
        {
          "label": "商談取引先責任者の役割のオブジェクト仕様",
          "href": "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitycontactrole.html"
        }
      ]
    }
  },
  "316": {
    "explanation": "カスタム例外は Exception またはそれに由来する既存の例外型を継承し、クラス名の末尾を Exception にします。通常のクラス同様に、インターフェースの実装やフィールド・メソッドの定義も可能です。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-custom.html",
    "lesson": {
      "primer": "空の例外クラスでもメッセージや getMessage() を利用できます。呼び出し側が条件ごとに対処を変える必要があるとき、意味を付けた例外型が役立ちます。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-custom.html"
        }
      ]
    }
  },
  "321": {
    "explanation": "削除が行われた段階で監査レコードを作るなら after delete と Trigger.old を使います。削除を止めるのが目的の before delete や、ごみ箱からの復元に反応する after undelete とは目的が異なります。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-context-variables.html",
    "lesson": {
      "primer": "同じトランザクション内で監査行を保存するため、元の削除処理が後から失敗すれば監査行も原則ロールバックされます。連鎖削除で子トリガーが起きないケースも別に扱います。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-context-variables.html"
        }
      ]
    }
  },
  "329": {
    "explanation": "該当する取引先責任者を見つけた時点で for を抜けるには break を使います。条件に該当するレコードを飛ばす continue と、処理全体を終了する return とは異なります。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html",
    "lesson": {
      "primer": "たとえば5件目で上司を見つけたら、残りの連絡先は比較せず、ループ後の処理へ進みます。入れ子なら break が抜けるのは現在のループだけです。",
      "reading": [
        {
          "label": "Salesforce公式リファレンス",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-core-concepts.html"
        }
      ]
    }
  },
  "62": {
    "explanation": "作成経路を問わず保存時に判定するには、Lead の before insert トリガーで値を検査し、無効なら addError() を呼びます。",
    "detail": "複数件のインポートでも Trigger.new の各 Lead を検査します。構文の確認と、メールボックスが実在するかの確認は別です。後者が必要なら別の設計として考えます。",
    "takeaway": "全経路の保存を止める検証はサーバー側で行う。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers.html",
    "lesson": {
      "why": "作成経路を問わず保存時に判定するには、Lead の before insert トリガーで値を検査し、無効なら addError() を呼びます。",
      "example": "複数件のインポートでも Trigger.new の各 Lead を検査します。構文の確認と、メールボックスが実在するかの確認は別です。後者が必要なら別の設計として考えます。",
      "options": [
        {
          "reason": "外部検証は要件にない通信を追加し、その選択肢だけでは全作成経路で保存を止められません。"
        },
        {
          "reason": "送信メッセージはデータを外部へ送るアクションで、入力形式を保存前に検査する仕組みではありません。"
        },
        {
          "reason": "作成時のトリガーでレコードや項目に addError() を付けると、その保存を拒否できます。"
        },
        {
          "reason": "特定画面のコンポーネントはAPIやインポート経由の作成までは制御できません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers.html"
        }
      ]
    }
  },
  "64": {
    "explanation": "先に for で取引先を1件ずつ取り出し、その中の if で最終更新日が90日を超えたか判断します。",
    "detail": "91日前なら更新候補、90日前ちょうどと89日前は「90日を超える」に当たりません。別途更新するなら候補を集め、ループ外で一括更新します。",
    "takeaway": "判定対象が各レコードなら for の内側に if。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-for.html",
    "lesson": {
      "why": "先に for で取引先を1件ずつ取り出し、その中の if で最終更新日が90日を超えたか判断します。",
      "example": "91日前なら更新候補、90日前ちょうどと89日前は「90日を超える」に当たりません。別途更新するなら候補を集め、ループ外で一括更新します。",
      "options": [
        {
          "reason": "繰り返しの位置は合っていますが、日付の大小を比較するには if が適します。"
        },
        {
          "reason": "ループ前に switch で分けても、まだ各取引先を取り出していません。"
        },
        {
          "reason": "外側の if は、一覧中のレコードごとの最終更新日を判定する位置ではありません。"
        },
        {
          "reason": "取引先を取り出すたびに、そのレコードの日時を条件式で判定できます。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-for.html"
        }
      ]
    }
  },
  "65": {
    "explanation": "部分成功を許すのは Database.insert(records, false) です。戻り値の SaveResult を入力と同じ順序で確認すると、成功と失敗を区別できます。",
    "detail": "3件中2件目だけ必須項目が空なら、残りの2件は成功し得ます。ただし、その後でトランザクション全体をロールバックすれば、成功分も確定しません。",
    "takeaway": "allOrNone=false は部分成功、SaveResult はレコード単位。",
    "link": "https://trailhead.salesforce.com/content/learn/modules/apex_database/apex_database_dml",
    "lesson": {
      "why": "部分成功を許すのは Database.insert(records, false) です。戻り値の SaveResult を入力と同じ順序で確認すると、成功と失敗を区別できます。",
      "example": "3件中2件目だけ必須項目が空なら、残りの2件は成功し得ます。ただし、その後でトランザクション全体をロールバックすれば、成功分も確定しません。",
      "options": [
        {
          "reason": "第2引数 false が部分成功を許し、結果は SaveResult に返ります。"
        },
        {
          "reason": "DML文の insert はこの呼び方では部分成功を指定できません。"
        },
        {
          "reason": "false を渡すのは insert 文でなく Database.insert メソッドです。"
        },
        {
          "reason": "true は全件成功か全件失敗かを選ぶ指定です。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://trailhead.salesforce.com/content/learn/modules/apex_database/apex_database_dml"
        }
      ]
    }
  },
  "70": {
    "explanation": "独自例外は組み込み Exception の派生型にし、名前は Exception で終えます。例外クラスでもインターフェースの実装や独自メンバーの定義が可能です。",
    "detail": "たとえば LimitNoticeException を作ると、呼び出し元は catch (LimitNoticeException e) でその種類だけを分けて扱えます。不正な入力など自分の業務ルールを表す例外と、プラットフォームのガバナ制限例外は別です。",
    "takeaway": "例外の種類は継承、付加的な契約は implements。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-custom.html",
    "lesson": {
      "why": "独自例外は組み込み Exception の派生型にし、名前は Exception で終えます。例外クラスでもインターフェースの実装や独自メンバーの定義が可能です。",
      "example": "たとえば LimitNoticeException を作ると、呼び出し元は catch (LimitNoticeException e) でその種類だけを分けて扱えます。不正な入力など自分の業務ルールを表す例外と、プラットフォームのガバナ制限例外は別です。",
      "options": [
        {
          "reason": "新しい種類の例外は、Apexの Exception の継承系列に属する必要があります。"
        },
        {
          "reason": "クラスとして必要なインターフェースを実装できます。"
        },
        {
          "reason": "固有の項目や補助メソッドを持てるため、禁止ではありません。"
        },
        {
          "reason": "クラス名が Exception で終わることはApexの命名要件です。"
        },
        {
          "reason": "例外型でない任意のクラスを親にして、カスタム例外として扱うことはできません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-custom.html"
        }
      ]
    }
  },
  "78": {
    "explanation": "旧ワークフロールールによる項目更新があると、before update と after update のトリガーが、元の保存と同じトランザクション内で追加でもう一度実行されます。",
    "detail": "取引先の保存時に履歴を作るトリガーなら、ワークフロー条件を満たすテストデータを保存し、履歴が二重作成されないことを件数で確認します。",
    "takeaway": "1回の保存と1回のトリガー実行は同義ではない。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html",
    "lesson": {
      "why": "旧ワークフロールールによる項目更新があると、before update と after update のトリガーが、元の保存と同じトランザクション内で追加でもう一度実行されます。",
      "example": "取引先の保存時に履歴を作るトリガーなら、ワークフロー条件を満たすテストデータを保存し、履歴が二重作成されないことを件数で確認します。",
      "options": [
        {
          "reason": "旧ワークフローの項目更新による追加処理では、カスタム入力規則はそのまま再実行されません。"
        },
        {
          "reason": "保存順序には、ワークフロー項目更新を受けて更新トリガーが再実行される段階があります。"
        },
        {
          "reason": "ワークフローの評価と項目更新は保存トランザクションのコミット前です。"
        },
        {
          "reason": "一般論として他のフローや子の更新で実行回数が増えるケースはありますが、この設問でApexトリガーのテストに直接影響するのは同じ保存の中でのトリガー再実行です。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html"
        }
      ]
    }
  },
  "83": {
    "explanation": "同じ sObject の同じイベントを処理するApexトリガーが複数あっても、その相互の実行順序は保証されません。",
    "detail": "ケースの before update で「入力値を整形してから分類する」必要があるなら、単一のトリガーから整形ハンドラー→分類ハンドラーと明示的に呼びます。",
    "takeaway": "複数トリガーの順序に依存せず、順序の必要な処理は一か所から呼ぶ。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html",
    "lesson": {
      "why": "同じ sObject の同じイベントを処理するApexトリガーが複数あっても、その相互の実行順序は保証されません。",
      "example": "ケースの before update で「入力値を整形してから分類する」必要があるなら、単一のトリガーから整形ハンドラー→分類ハンドラーと明示的に呼びます。",
      "options": [
        {
          "reason": "作成日時は実行順序として保証されません。"
        },
        {
          "reason": "テストで対象レコードをDMLすると該当イベントのトリガーが動きます。テストコードからトリガー名を指定して起動するわけではありません。"
        },
        {
          "reason": "Apexトリガー間の順番を設定する機能はありません。順序はハンドラーの呼び出し順で表します。"
        },
        {
          "reason": "同一オブジェクト・同一イベントでは、複数のトリガーの順番は保証されません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-order-of-execution.html"
        }
      ]
    }
  },
  "87": {
    "explanation": "原文の旧機能を含む選択肢では、取引先のプロセスビルダーと取引先のApexトリガーが対象です。現在の新規構築では、関連レコードを更新できる保存後のレコードトリガーフローを先に検討します。",
    "detail": "取引先の区分が切り替わったとき、取引先IDで関連商談を絞り、対象商談の項目を実際に更新します。単に値を表示する数式では、保存された商談項目は更新されません。",
    "takeaway": "親の変更をきっかけに子を書き換えるのか、親の値を参照するだけなのかを分ける。",
    "link": "https://help.salesforce.com/s/articleView?id=001096524&language=en_US&type=1",
    "lesson": {
      "why": "原文の旧機能を含む選択肢では、取引先のプロセスビルダーと取引先のApexトリガーが対象です。現在の新規構築では、関連レコードを更新できる保存後のレコードトリガーフローを先に検討します。",
      "example": "取引先の区分が切り替わったとき、取引先IDで関連商談を絞り、対象商談の項目を実際に更新します。単に値を表示する数式では、保存された商談項目は更新されません。",
      "options": [
        {
          "reason": "旧機能として関連レコードを指定して更新できました。2025年12月31日でサポート終了のため、新規開発の第一候補ではありません。"
        },
        {
          "reason": "取引先の旧ワークフロー項目更新で、その配下にある複数の商談を一括で更新する使い方はできません。"
        },
        {
          "reason": "クロスオブジェクト数式は関連データの値を計算・表示するものです。商談の保存項目に書き込みません。"
        },
        {
          "reason": "対象取引先のIDで商談をまとめて取得し、Apexで一括更新できます。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://help.salesforce.com/s/articleView?id=001096524&language=en_US&type=1"
        }
      ]
    }
  },
  "89": {
    "explanation": "ログの値は 2 です。do-while は本体を一度実行してから末尾の条件を確認するため、開始時の x だけを見て終了はしません。",
    "detail": "x は 0 → 代入で 1 → x++ で 2 と変わります。最後に 2 < 1 を調べると偽なので、2回目には入りません。",
    "takeaway": "do-while では本体が先、継続判定が後。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-do-while.html",
    "lesson": {
      "why": "ログの値は 2 です。do-while は本体を一度実行してから末尾の条件を確認するため、開始時の x だけを見て終了はしません。",
      "example": "x は 0 → 代入で 1 → x++ で 2 と変わります。最後に 2 < 1 を調べると偽なので、2回目には入りません。",
      "options": [
        {
          "reason": "初期値のままではありません。本体は条件確認より先に実行されます。"
        },
        {
          "reason": "代入直後は1ですが、その後の x++ が実行されます。"
        },
        {
          "reason": "代入後に1回増えて2になり、この時点で条件を満たさず終了します。"
        },
        {
          "reason": "2回目の実行はないため3にはなりません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-do-while.html"
        }
      ]
    }
  },
  "90": {
    "explanation": "3.14159 のように小数部を持つ数値を保持できるのは Double と Decimal です。Integer と Long は整数型で、小数をこの式のまま直接代入することはできません。",
    "detail": "概算の測定値なら Double を使う場面もありますが、円や税額など十進の桁・丸めが重要なら Decimal を選び、必要な丸め方を指定します。",
    "takeaway": "小数を扱える型と、十進の精度が必要な型を区別する。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html",
    "lesson": {
      "why": "3.14159 のように小数部を持つ数値を保持できるのは Double と Decimal です。Integer と Long は整数型で、小数をこの式のまま直接代入することはできません。",
      "example": "概算の測定値なら Double を使う場面もありますが、円や税額など十進の桁・丸めが重要なら Decimal を選び、必要な丸め方を指定します。",
      "options": [
        {
          "reason": "Double は浮動小数点数を扱えます。"
        },
        {
          "reason": "Integer は整数しか保持できず、小数リテラルは暗黙に整数へ切り捨てられません。"
        },
        {
          "reason": "Decimal は十進小数を扱えるため、記述された代入は有効です。"
        },
        {
          "reason": "Long は Integer より大きな範囲を扱う整数型です。小数型ではありません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html"
        }
      ]
    }
  },
  "92": {
    "explanation": "after insert では自動付与された新規レコードIDを参照できます。そのIDを関連レコードの参照項目に設定して保存できるのが、before insert との違いです。",
    "detail": "取引先を作った直後に問い合わせ記録も作るなら、after insert で Account.Id を子の AccountId に設定します。一方、取引先自身の項目を値決めするなら before insert で Trigger.new の値を設定します。",
    "takeaway": "自分の項目を整えるなら before、採番済みIDを他レコードで使うなら after。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers.html",
    "lesson": {
      "why": "after insert では自動付与された新規レコードIDを参照できます。そのIDを関連レコードの参照項目に設定して保存できるのが、before insert との違いです。",
      "example": "取引先を作った直後に問い合わせ記録も作るなら、after insert で Account.Id を子の AccountId に設定します。一方、取引先自身の項目を値決めするなら before insert で Trigger.new の値を設定します。",
      "options": [
        {
          "reason": "after insert は入力規則を無効にする仕組みではありません。入力規則に失敗した保存を通過させません。"
        },
        {
          "reason": "新規レコードのIDを利用でき、関連レコードにそのIDを入れられます。"
        },
        {
          "reason": "after であることだけで同期コールアウトが許可されるわけではありません。トリガーからのコールアウトは非同期処理として設計します。"
        },
        {
          "reason": "after の Trigger.new は読み取り専用です。そのレコードを直接変更するためのイベントではありません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers.html"
        }
      ]
    }
  },
  "98": {
    "explanation": "インスタンス変数に final を付け、宣言時かコンストラクターのどちらかで初期化します。static は共有範囲を決める指定であり、再代入を禁止する指定ではありません。",
    "detail": "各契約の与信枠を異なる値で固定したいなら、契約オブジェクトを生成したときだけコンストラクターで代入します。すべての契約で同じ固定値を使う場合とは設計が違います。",
    "takeaway": "1回だけ代入は final、クラス内での共有は static。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-constants.html",
    "lesson": {
      "why": "インスタンス変数に final を付け、宣言時かコンストラクターのどちらかで初期化します。static は共有範囲を決める指定であり、再代入を禁止する指定ではありません。",
      "example": "各契約の与信枠を異なる値で固定したいなら、契約オブジェクトを生成したときだけコンストラクターで代入します。すべての契約で同じ固定値を使う場合とは設計が違います。",
      "options": [
        {
          "reason": "static はクラス変数にするだけで、再代入を防げません。また、インスタンスコンストラクターは static 初期化の位置ではありません。"
        },
        {
          "reason": "final のインスタンス変数をコンストラクターで一度だけ設定できます。"
        },
        {
          "reason": "static 初期化ブロックで初期値を入れても、final がなければ後から変更できます。"
        },
        {
          "reason": "final 変数に宣言と同時に値を設定する方法も有効です。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-constants.html"
        }
      ]
    }
  },
  "102": {
    "explanation": "独自例外はクラス宣言で Exception を extends し、名前の末尾を Exception にします。変数宣言やキャストだけで新しい例外型を定義することはできません。",
    "detail": "エラーの種類を分けて扱いたいなら、CustomException を定義してから、必要な箇所で throw new CustomException(...) を使います。型の定義と、その型の例外を発生させる操作は別です。",
    "takeaway": "カスタム例外の定義は `class 名前Exception extends Exception`。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-custom.html",
    "lesson": {
      "why": "独自例外はクラス宣言で Exception を extends し、名前の末尾を Exception にします。変数宣言やキャストだけで新しい例外型を定義することはできません。",
      "example": "エラーの種類を分けて扱いたいなら、CustomException を定義してから、必要な箇所で throw new CustomException(...) を使います。型の定義と、その型の例外を発生させる操作は別です。",
      "options": [
        {
          "reason": "クラスの宣言、Exception の継承、クラス名の末尾がすべて要件を満たします。"
        },
        {
          "reason": "キャストは既存の型として値を扱う操作で、新しいクラスの定義にはなりません。"
        },
        {
          "reason": "Exception はインターフェースではなく基底クラスなので、継承には extends を使います。"
        },
        {
          "reason": "変数宣言とキャストを書いても、CustomException 型は定義されません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-exception-custom.html"
        }
      ]
    }
  },
  "104": {
    "explanation": "ごみ箱から戻した操作で監査レコードを作るには、after undelete を使います。Apexには before undelete トリガーイベントはありません。",
    "detail": "復元時に Trigger.new から戻されたレコードのIDを取り、別の監査オブジェクトに記録します。復元に失敗するなどトランザクション全体がロールバックされると、その監査DMLも通常は確定しません。",
    "takeaway": "削除と復元は別イベント。復元は after undelete。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers.html",
    "lesson": {
      "why": "ごみ箱から戻した操作で監査レコードを作るには、after undelete を使います。Apexには before undelete トリガーイベントはありません。",
      "example": "復元時に Trigger.new から戻されたレコードのIDを取り、別の監査オブジェクトに記録します。復元に失敗するなどトランザクション全体がロールバックされると、その監査DMLも通常は確定しません。",
      "options": [
        {
          "reason": "削除される前のイベントです。ごみ箱から戻す操作には反応しません。"
        },
        {
          "reason": "削除された後のイベントです。復元の監査ではありません。"
        },
        {
          "reason": "Apexトリガーに復元前のイベントは定義されていません。"
        },
        {
          "reason": "復元後のイベントで、Trigger.new から復元レコードを参照できます。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers.html"
        }
      ]
    }
  },
  "105": {
    "explanation": "購読組織の別名前空間から呼べる公開APIにするには、外側の Apex クラスと対象メソッドの両方を global にします。public はパッケージ外に一般公開する指定ではありません。",
    "detail": "利用者が `パッケージの名前空間.Bodyfat` 経由で計算を呼ぶ場合、メソッドだけでなくクラスそのものも参照できる必要があります。公開する範囲は将来の互換性を考えて最小限にします。",
    "takeaway": "パッケージ外への公開は、入口のクラスと呼びたいメソッドを両方 global。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-access-modifiers.html",
    "lesson": {
      "why": "購読組織の別名前空間から呼べる公開APIにするには、外側の Apex クラスと対象メソッドの両方を global にします。public はパッケージ外に一般公開する指定ではありません。",
      "example": "利用者が `パッケージの名前空間.Bodyfat` 経由で計算を呼ぶ場合、メソッドだけでなくクラスそのものも参照できる必要があります。公開する範囲は将来の互換性を考えて最小限にします。",
      "options": [
        {
          "reason": "クラス・メソッドの両方が public では、要件の別名前空間への一般公開に足りません。"
        },
        {
          "reason": "外側のクラスにアクセスでき、その中のメソッドも呼べるようになります。"
        },
        {
          "reason": "global メソッドを持つには、それを含むクラスも global である必要があります。"
        },
        {
          "reason": "最初の public/public と同じ指定で、別名前空間からの呼び出しを許可しません。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-access-modifiers.html"
        }
      ]
    }
  },
  "109": {
    "explanation": "ヒープ対策は、同時にメモリへ保持するデータ量を減らすことです。大きな結果の読み込みは SOQL for ループで分割し、不要になった大きなコレクションは参照を手放します。",
    "detail": "全件を巨大なリストにしてから処理せず、小さなバッチで処理します。変数を null にしても他の変数が同じリストを参照していれば解放されず、即座の回収も保証されません。",
    "takeaway": "必要な項目だけを取得し、一度に保持する件数と時間を抑える。",
    "link": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-for-soql.html",
    "lesson": {
      "why": "ヒープ対策は、同時にメモリへ保持するデータ量を減らすことです。大きな結果の読み込みは SOQL for ループで分割し、不要になった大きなコレクションは参照を手放します。",
      "example": "全件を巨大なリストにしてから処理せず、小さなバッチで処理します。変数を null にしても他の変数が同じリストを参照していれば解放されず、即座の回収も保証されません。",
      "options": [
        {
          "reason": "transient は主にVisualforceのビューステートへ載せないための指定で、トリガーのヒープ削減策ではありません。"
        },
        {
          "reason": "一括取得が必要なことはありますが、項目をクエリしてさらに保持するだけではヒープは減りません。"
        },
        {
          "reason": "使い終えた大きなデータの参照を残さないと、不要なメモリ保持を減らせます。"
        },
        {
          "reason": "SOQL for ループは結果を分割取得するため、巨大な結果を一度に保持する方式よりヒープ消費を抑えられます。"
        }
      ],
      "reading": [
        {
          "label": "Salesforce公式資料",
          "href": "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-for-soql.html"
        }
      ]
    }
  }
};
