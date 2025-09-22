export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instanciate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      campus_areas: {
        Row: {
          campus_area_id: number
          name: string
        }
        Insert: {
          campus_area_id?: number
          name: string
        }
        Update: {
          campus_area_id?: number
          name?: string
        }
        Relationships: []
      }
      courses: {
        Row: {
          course_code: string
        }
        Insert: {
          course_code: string
        }
        Update: {
          course_code?: string
        }
        Relationships: []
      }
      email_waitlist: {
        Row: {
          created_at: string
          email: string
          id: string
          user_id: string | null
          verified: boolean
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          user_id?: string | null
          verified?: boolean
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          user_id?: string | null
          verified?: boolean
        }
        Relationships: []
      }
      embeddings: {
        Row: {
          created_at: string | null
          embedding: string
          embedding_id: string
          record_id: string
          table_name: string
        }
        Insert: {
          created_at?: string | null
          embedding: string
          embedding_id?: string
          record_id: string
          table_name: string
        }
        Update: {
          created_at?: string | null
          embedding?: string
          embedding_id?: string
          record_id?: string
          table_name?: string
        }
        Relationships: []
      }
      languages: {
        Row: {
          autonym: string
          language_id: string
          name: string
        }
        Insert: {
          autonym: string
          language_id: string
          name: string
        }
        Update: {
          autonym?: string
          language_id?: string
          name?: string
        }
        Relationships: []
      }
      majors: {
        Row: {
          id: number
          major: string
          major_category: string
        }
        Insert: {
          id: number
          major: string
          major_category: string
        }
        Update: {
          id?: number
          major?: string
          major_category?: string
        }
        Relationships: []
      }
      session: {
        Row: {
          created_at: string
          id: string
          name: string
          user_id: number
        }
        Insert: {
          created_at: string
          id: string
          name: string
          user_id: number
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "session_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user"
            referencedColumns: ["id"]
          },
        ]
      }
      user: {
        Row: {
          created_at: string
          email: string
          hashed_password: string
          id: number
        }
        Insert: {
          created_at: string
          email: string
          hashed_password: string
          id?: number
        }
        Update: {
          created_at?: string
          email?: string
          hashed_password?: string
          id?: number
        }
        Relationships: []
      }
      user_courses: {
        Row: {
          course_code: string
          section: string
          semester: string
          user_id: string
        }
        Insert: {
          course_code: string
          section: string
          semester: string
          user_id: string
        }
        Update: {
          course_code?: string
          section?: string
          semester?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_courses_course_code_fkey"
            columns: ["course_code"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["course_code"]
          },
          {
            foreignKeyName: "user_courses_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_languages: {
        Row: {
          language_id: string
          proficiency: number
          user_id: string
        }
        Insert: {
          language_id: string
          proficiency: number
          user_id: string
        }
        Update: {
          language_id?: string
          proficiency?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_languages_language_id_fkey"
            columns: ["language_id"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["language_id"]
          },
          {
            foreignKeyName: "user_languages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_links: {
        Row: {
          link_type: string
          url: string
          user_id: string
        }
        Insert: {
          link_type: string
          url: string
          user_id: string
        }
        Update: {
          link_type?: string
          url?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_links_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      users: {
        Row: {
          created_at: string | null
          date_of_birth: string | null
          degree: Database["public"]["Enums"]["degree_level"] | null
          email: string
          email_verified: boolean | null
          favorite_campus_areas_ids: number[] | null
          first_name: string | null
          gender: Database["public"]["Enums"]["gender"] | null
          graduation_year: number | null
          hobbies: string[] | null
          intention_ids: number[] | null
          last_name: string | null
          major_id: number | null
          max_age_group: number | null
          min_age_group: number | null
          minor_id: number | null
          phone_number: string | null
          preferred_program_id: number | null
          profile_picture_url: string | null
          pronouns: string | null
          social_activities: string[] | null
          updated_at: string | null
          user_id: string
          year_started: number | null
        }
        Insert: {
          created_at?: string | null
          date_of_birth?: string | null
          degree?: Database["public"]["Enums"]["degree_level"] | null
          email: string
          email_verified?: boolean | null
          favorite_campus_areas_ids?: number[] | null
          first_name?: string | null
          gender?: Database["public"]["Enums"]["gender"] | null
          graduation_year?: number | null
          hobbies?: string[] | null
          intention_ids?: number[] | null
          last_name?: string | null
          major_id?: number | null
          max_age_group?: number | null
          min_age_group?: number | null
          minor_id?: number | null
          phone_number?: string | null
          preferred_program_id?: number | null
          profile_picture_url?: string | null
          pronouns?: string | null
          social_activities?: string[] | null
          updated_at?: string | null
          user_id?: string
          year_started?: number | null
        }
        Update: {
          created_at?: string | null
          date_of_birth?: string | null
          degree?: Database["public"]["Enums"]["degree_level"] | null
          email?: string
          email_verified?: boolean | null
          favorite_campus_areas_ids?: number[] | null
          first_name?: string | null
          gender?: Database["public"]["Enums"]["gender"] | null
          graduation_year?: number | null
          hobbies?: string[] | null
          intention_ids?: number[] | null
          last_name?: string | null
          major_id?: number | null
          max_age_group?: number | null
          min_age_group?: number | null
          minor_id?: number | null
          phone_number?: string | null
          preferred_program_id?: number | null
          profile_picture_url?: string | null
          pronouns?: string | null
          social_activities?: string[] | null
          updated_at?: string | null
          user_id?: string
          year_started?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "users_major_id_fkey"
            columns: ["major_id"]
            isOneToOne: false
            referencedRelation: "majors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "users_minor_id_fkey"
            columns: ["minor_id"]
            isOneToOne: false
            referencedRelation: "majors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "users_preferred_program_id_fkey"
            columns: ["preferred_program_id"]
            isOneToOne: false
            referencedRelation: "majors"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      array_has_duplicates: {
        Args: { "": unknown }
        Returns: boolean
      }
      binary_quantize: {
        Args: { "": string } | { "": unknown }
        Returns: unknown
      }
      halfvec_avg: {
        Args: { "": number[] }
        Returns: unknown
      }
      halfvec_out: {
        Args: { "": unknown }
        Returns: unknown
      }
      halfvec_send: {
        Args: { "": unknown }
        Returns: string
      }
      halfvec_typmod_in: {
        Args: { "": unknown[] }
        Returns: number
      }
      hnsw_bit_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      hnsw_halfvec_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      hnsw_sparsevec_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      hnswhandler: {
        Args: { "": unknown }
        Returns: unknown
      }
      ivfflat_bit_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      ivfflat_halfvec_support: {
        Args: { "": unknown }
        Returns: unknown
      }
      ivfflathandler: {
        Args: { "": unknown }
        Returns: unknown
      }
      l2_norm: {
        Args: { "": unknown } | { "": unknown }
        Returns: number
      }
      l2_normalize: {
        Args: { "": string } | { "": unknown } | { "": unknown }
        Returns: string
      }
      sparsevec_out: {
        Args: { "": unknown }
        Returns: unknown
      }
      sparsevec_send: {
        Args: { "": unknown }
        Returns: string
      }
      sparsevec_typmod_in: {
        Args: { "": unknown[] }
        Returns: number
      }
      vector_avg: {
        Args: { "": number[] }
        Returns: string
      }
      vector_dims: {
        Args: { "": string } | { "": unknown }
        Returns: number
      }
      vector_norm: {
        Args: { "": string }
        Returns: number
      }
      vector_out: {
        Args: { "": string }
        Returns: unknown
      }
      vector_send: {
        Args: { "": string }
        Returns: string
      }
      vector_typmod_in: {
        Args: { "": unknown[] }
        Returns: number
      }
    }
    Enums: {
      degree_level: "Bachelors" | "Masters" | "PhD"
      gender: "Male" | "Female" | "Non-Binary" | "Other"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      degree_level: ["Bachelors", "Masters", "PhD"],
      gender: ["Male", "Female", "Non-Binary", "Other"],
    },
  },
} as const
